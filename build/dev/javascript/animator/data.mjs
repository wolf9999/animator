//# sourceMappingURL=data.mjs.map
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import * as $result from "../gleam_stdlib/gleam/result.mjs";
import * as $string from "../gleam_stdlib/gleam/string.mjs";
import {
  storageGet as storage_get,
  storageSet as storage_set,
  promptDrawingName as prompt_drawing_name,
} from "./data_ffi.mjs";
import { Ok, Error, Empty as $Empty, prepend as listPrepend } from "./gleam.mjs";

export { prompt_drawing_name, storage_get, storage_set };

const field_sep = "\u{1f}";

const record_sep = "\u{1e}";

const library_key = "animator-library";

function to_drawing(record) {
  let $ = $string.split_once(record, field_sep);
  if ($ instanceof Ok) {
    let name_and_source = $[0];
    return name_and_source;
  } else {
    return [record, ""];
  }
}

/**
 * Every saved drawing, in the order they were saved, and the name of the one
 * that was open -- or Error(Nil) if localStorage has no library yet (first
 * visit, or a browser that blocks it).
 */
export function load_library() {
  return $result.try$(
    storage_get(library_key),
    (text) => {
      let $ = $string.split(text, record_sep);
      if ($ instanceof $Empty) {
        return new Error(undefined);
      } else {
        let current = $.head;
        let records = $.tail;
        return new Ok([current, $list.map(records, to_drawing)]);
      }
    },
  );
}

/**
 * Save every drawing, and which one was open, to localStorage, replacing
 * whatever was there.
 */
export function save_library(current, drawings) {
  let records = $list.map(
    drawings,
    (d) => { return (d[0] + field_sep) + d[1]; },
  );
  return storage_set(
    library_key,
    $string.join(listPrepend(current, records), record_sep),
  );
}
