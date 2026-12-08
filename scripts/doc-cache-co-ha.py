"""Read only preserved website caches; retain Firestore documents, never auth tokens."""
import sys
import json
from pathlib import Path
sys.path.insert(0, str(Path('.recovery-tools/python-libs').resolve()))
from ccl_chromium_reader import ccl_chromium_indexeddb

root = Path('data-backup/browser-cache-co-ha-2026-12-05')
out = []
def normalize(value):
    if isinstance(value, bytes):
        # V8 one-byte strings store Latin-1 code units, including Vietnamese accents.
        return value.decode('latin-1')
    if isinstance(value, dict):
        return {normalize(k): normalize(v) for k, v in value.items()}
    if isinstance(value, (list, tuple)):
        return [normalize(v) for v in value]
    return value
for folder in root.glob('*.leveldb'):
    wrapper = ccl_chromium_indexeddb.WrappedIndexDB(folder)
    for dbid in wrapper.database_ids:
        if 'firestore' not in dbid.name.lower():
            continue
        db = wrapper[dbid]
        print(json.dumps({'cache': folder.name, 'database': dbid.name, 'stores': list(db.object_store_names)}), flush=True)
        for store in db:
            if not store.name or ('remote' not in store.name.lower() and 'document' not in store.name.lower()):
                continue
            count = 0
            for record in store.iterate_records(bad_deserializer_data_handler=lambda k, v: None):
                value = record.value
                if not isinstance(value, dict):
                    continue
                # Only cached documents, excluding client/authentication metadata.
                if not any(k in value for k in ('document', 'noDocument', 'unknownDocument')):
                    continue
                out.append({'cache': folder.name, 'store': store.name, 'seq': record.ldb_seq_no, 'live': record.is_live, 'value': normalize(value)})
                count += 1
            print(json.dumps({'store': store.name, 'records': count}), flush=True)
    wrapper.close()
target = root / 'firestore-documents.json'
target.write_text(json.dumps(out, ensure_ascii=False, default=str), encoding='utf-8')
print(json.dumps({'output': str(target), 'records': len(out)}))
