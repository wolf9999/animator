//# sourceMappingURL=app.mjs.map
import * as $float from "../gleam_stdlib/gleam/float.mjs";
import * as $int from "../gleam_stdlib/gleam/int.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import * as $result from "../gleam_stdlib/gleam/result.mjs";
import * as $lustre from "../lustre/lustre.mjs";
import * as $attr from "../lustre/lustre/attribute.mjs";
import * as $effect from "../lustre/lustre/effect.mjs";
import * as $element from "../lustre/lustre/element.mjs";
import * as $html from "../lustre/lustre/element/html.mjs";
import * as $event from "../lustre/lustre/event.mjs";
import * as $builtins from "./builtins.mjs";
import * as $data from "./data.mjs";
import * as $drawing from "./drawing.mjs";
import * as $editor from "./editor.mjs";
import * as $errors from "./errors.mjs";
import * as $examples from "./examples.mjs";
import {
  Ok,
  Empty as $Empty,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
  makeError,
} from "./gleam.mjs";
import * as $parser from "./parser.mjs";
import * as $render from "./render.mjs";
import * as $shape from "./shape.mjs";

const FILEPATH = "src/app.gleam";

export class Model extends $CustomType {
  constructor(source, code_open, error, shape_slider, speed, drawings, current_name) {
    super();
    this.source = source;
    this.code_open = code_open;
    this.error = error;
    this.shape_slider = shape_slider;
    this.speed = speed;
    this.drawings = drawings;
    this.current_name = current_name;
  }
}
export const Model$Model = (source, code_open, error, shape_slider, speed, drawings, current_name) =>
  new Model(source,
  code_open,
  error,
  shape_slider,
  speed,
  drawings,
  current_name);
export const Model$isModel = (value) => value instanceof Model;
export const Model$Model$source = (value) => value.source;
export const Model$Model$0 = (value) => value.source;
export const Model$Model$code_open = (value) => value.code_open;
export const Model$Model$1 = (value) => value.code_open;
export const Model$Model$error = (value) => value.error;
export const Model$Model$2 = (value) => value.error;
export const Model$Model$shape_slider = (value) => value.shape_slider;
export const Model$Model$3 = (value) => value.shape_slider;
export const Model$Model$speed = (value) => value.speed;
export const Model$Model$4 = (value) => value.speed;
export const Model$Model$drawings = (value) => value.drawings;
export const Model$Model$5 = (value) => value.drawings;
export const Model$Model$current_name = (value) => value.current_name;
export const Model$Model$6 = (value) => value.current_name;

export class SetCode extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetCode = ($0) => new SetCode($0);
export const Msg$isSetCode = (value) => value instanceof SetCode;
export const Msg$SetCode$0 = (value) => value[0];

export class SetShapeSlider extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetShapeSlider = ($0) => new SetShapeSlider($0);
export const Msg$isSetShapeSlider = (value) => value instanceof SetShapeSlider;
export const Msg$SetShapeSlider$0 = (value) => value[0];

export class SetSpeed extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetSpeed = ($0) => new SetSpeed($0);
export const Msg$isSetSpeed = (value) => value instanceof SetSpeed;
export const Msg$SetSpeed$0 = (value) => value[0];

export class SelectDrawing extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SelectDrawing = ($0) => new SelectDrawing($0);
export const Msg$isSelectDrawing = (value) => value instanceof SelectDrawing;
export const Msg$SelectDrawing$0 = (value) => value[0];

export class NewDrawingNamed extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$NewDrawingNamed = ($0) => new NewDrawingNamed($0);
export const Msg$isNewDrawingNamed = (value) =>
  value instanceof NewDrawingNamed;
export const Msg$NewDrawingNamed$0 = (value) => value[0];

export class ToggleCode extends $CustomType {}
export const Msg$ToggleCode$const = new ToggleCode();
export const Msg$ToggleCode = () => Msg$ToggleCode$const;
export const Msg$isToggleCode = (value) => value instanceof ToggleCode;

/**
 * The stroke colour given to every path: the shape language has no notion
 * of colour, so the app applies one uniformly.
 * 
 * @ignore
 */
const stroke_color = "#89ddff";

const default_code = "fn draw(shape_slider: Int) -> List(Path) {\n  [Path(Line(Point(0, 0), Point(100, 100)), 0, 10, 2)]\n}\n";

const new_drawing_value = "";

/**
 * Your app's public address, once you've deployed it in Problem 13, such as
 * "https://your-username.github.io/animator/".
 */
export const public_url = "https://wolf9999.github.io/animator/";

/**
 * Set to True if you would like your app's URL included in the course gallery.
 */
export const include_app_in_gallery = false;

/**
 * A link to your video from Problem 14, which anyone with the link can watch.
 */
export const video_url = "";

/**
 * Set to True if you would like your video included in the course gallery.
 */
export const include_video_in_gallery = false;

function persist(model) {
  return $effect.from(
    (_) => { return $data.save_library(model.current_name, model.drawings); },
  );
}

function clear_drawing() {
  return $effect.from(
    (_) => {
      $render.reset_clock();
      return $render.set_drawing($List$Empty$const);
    },
  );
}

function animate(paths, reset) {
  let render_paths = $list.map(
    paths,
    (_capture) => { return $render.render_path(_capture, stroke_color); },
  );
  return $effect.from(
    (_) => {
      if (reset) {
        $render.reset_clock();
      } else {
        undefined;
      }
      return $render.set_drawing(render_paths);
    },
  );
}

function run_source(shape_slider, source) {
  let $ = $parser.parse_program(source, $builtins.global_frame());
  if ($ instanceof Ok) {
    let program = $[0];
    let _pipe = $drawing.try_draw(shape_slider, program);
    return $result.map_error(_pipe, $errors.error_message);
  } else {
    return $;
  }
}

function open(model, name, source) {
  let model$1 = new Model(
    source,
    model.code_open,
    model.error,
    model.shape_slider,
    model.speed,
    model.drawings,
    name,
  );
  let _block;
  let $1 = run_source(model$1.shape_slider, source);
  if ($1 instanceof Ok) {
    let paths = $1[0];
    _block = [
      new Model(
        model$1.source,
        model$1.code_open,
        "",
        model$1.shape_slider,
        model$1.speed,
        model$1.drawings,
        model$1.current_name,
      ),
      animate(paths, true),
    ];
  } else {
    let msg = $1[0];
    _block = [
      new Model(
        model$1.source,
        model$1.code_open,
        msg,
        model$1.shape_slider,
        model$1.speed,
        model$1.drawings,
        model$1.current_name,
      ),
      clear_drawing(),
    ];
  }
  let $ = _block;
  let model$2 = $[0];
  let draw = $[1];
  return [
    model$2,
    $effect.batch(
      listPrepend(
        persist(model$2),
        listPrepend(
          $editor.mount(source, (var0) => { return new SetCode(var0); }),
          listPrepend(draw, $List$Empty$const),
        ),
      ),
    ),
  ];
}

function first_drawing(loop$drawings) {
  while (true) {
    let drawings = loop$drawings;
    if (drawings instanceof $Empty) {
      loop$drawings = $examples.all;
    } else {
      let name = drawings.head[0];
      let source = drawings.head[1];
      return [drawings, name, source];
    }
  }
}

function initial_library() {
  let $ = $data.load_library();
  if ($ instanceof Ok) {
    let current = $[0][0];
    let drawings = $[0][1];
    let $1 = $list.key_find(drawings, current);
    if ($1 instanceof Ok) {
      let source = $1[0];
      return [drawings, current, source];
    } else {
      return first_drawing(drawings);
    }
  } else {
    return first_drawing($examples.all);
  }
}

export function init(_) {
  let $ = initial_library();
  let drawings = $[0];
  let name = $[1];
  let source = $[2];
  return open(
    new Model(source, true, "", 50, 1.0, drawings, name),
    name,
    source,
  );
}

function load_drawing(model, name) {
  let $ = $list.key_find(model.drawings, name);
  if ($ instanceof Ok) {
    let source = $[0];
    return open(model, name, source);
  } else {
    return [model, $effect.none()];
  }
}

function set_source(drawings, name, source) {
  return $list.map(
    drawings,
    (d) => {
      let $ = d[0] === name;
      if ($) {
        return [name, source];
      } else {
        return d;
      }
    },
  );
}

export function update(model, msg) {
  if (msg instanceof SetCode) {
    let text = msg[0];
    let model$1 = new Model(
      text,
      model.code_open,
      model.error,
      model.shape_slider,
      model.speed,
      set_source(model.drawings, model.current_name, text),
      model.current_name,
    );
    let save = persist(model$1);
    let $ = run_source(model$1.shape_slider, text);
    if ($ instanceof Ok) {
      let paths = $[0];
      return [
        new Model(
          model$1.source,
          model$1.code_open,
          "",
          model$1.shape_slider,
          model$1.speed,
          model$1.drawings,
          model$1.current_name,
        ),
        $effect.batch(
          listPrepend(
            save,
            listPrepend(animate(paths, true), $List$Empty$const),
          ),
        ),
      ];
    } else {
      let msg$1 = $[0];
      return [
        new Model(
          model$1.source,
          model$1.code_open,
          msg$1,
          model$1.shape_slider,
          model$1.speed,
          model$1.drawings,
          model$1.current_name,
        ),
        save,
      ];
    }
  } else if (msg instanceof SetShapeSlider) {
    let n = msg[0];
    let model$1 = new Model(
      model.source,
      model.code_open,
      model.error,
      n,
      model.speed,
      model.drawings,
      model.current_name,
    );
    let $ = run_source(n, model$1.source);
    if ($ instanceof Ok) {
      let paths = $[0];
      return [
        new Model(
          model$1.source,
          model$1.code_open,
          "",
          model$1.shape_slider,
          model$1.speed,
          model$1.drawings,
          model$1.current_name,
        ),
        animate(paths, false),
      ];
    } else {
      let msg$1 = $[0];
      return [
        new Model(
          model$1.source,
          model$1.code_open,
          msg$1,
          model$1.shape_slider,
          model$1.speed,
          model$1.drawings,
          model$1.current_name,
        ),
        $effect.none(),
      ];
    }
  } else if (msg instanceof SetSpeed) {
    let rate = msg[0];
    return [
      new Model(
        model.source,
        model.code_open,
        model.error,
        model.shape_slider,
        rate,
        model.drawings,
        model.current_name,
      ),
      $effect.from((_) => { return $render.set_speed(rate); }),
    ];
  } else if (msg instanceof SelectDrawing) {
    let value = msg[0];
    if (value === "") {
      return [
        model,
        $effect.from(
          (dispatch) => {
            return dispatch(new NewDrawingNamed($data.prompt_drawing_name()));
          },
        ),
      ];
    } else {
      let name = msg[0];
      return load_drawing(model, name);
    }
  } else if (msg instanceof NewDrawingNamed) {
    let $ = msg[0];
    if ($ === "") {
      return [model, $effect.none()];
    } else {
      let name = $;
      let model$1 = new Model(
        model.source,
        model.code_open,
        model.error,
        model.shape_slider,
        model.speed,
        $list.append(
          model.drawings,
          listPrepend([name, default_code], $List$Empty$const),
        ),
        model.current_name,
      );
      return load_drawing(model$1, name);
    }
  } else {
    return [
      new Model(
        model.source,
        !model.code_open,
        model.error,
        model.shape_slider,
        model.speed,
        model.drawings,
        model.current_name,
      ),
      $effect.none(),
    ];
  }
}

function parse_rate(s, fallback) {
  let $ = $float.parse(s);
  if ($ instanceof Ok) {
    let rate = $[0];
    return rate;
  } else {
    let $1 = $int.parse(s);
    if ($1 instanceof Ok) {
      let n = $1[0];
      return $int.to_float(n);
    } else {
      return fallback;
    }
  }
}

function view_slider_row(
  label,
  test_id,
  min,
  max,
  step,
  value,
  value_text,
  on_input
) {
  return $html.label(
    listPrepend($attr.class$("control-row"), $List$Empty$const),
    listPrepend(
      $html.span(
        listPrepend($attr.class$("control-label"), $List$Empty$const),
        listPrepend($html.text(label), $List$Empty$const),
      ),
      listPrepend(
        $html.input(
          listPrepend(
            $attr.type_("range"),
            listPrepend(
              $attr.attribute("data-test-id", test_id),
              listPrepend(
                $attr.min(min),
                listPrepend(
                  $attr.max(max),
                  listPrepend(
                    $attr.step(step),
                    listPrepend(
                      $attr.value(value),
                      listPrepend($event.on_input(on_input), $List$Empty$const),
                    ),
                  ),
                ),
              ),
            ),
          ),
        ),
        listPrepend(
          $html.span(
            listPrepend($attr.class$("control-value"), $List$Empty$const),
            listPrepend($html.text(value_text), $List$Empty$const),
          ),
          $List$Empty$const,
        ),
      ),
    ),
  );
}

function view_controls(model) {
  return $html.div(
    listPrepend($attr.class$("controls"), $List$Empty$const),
    listPrepend(
      view_slider_row(
        "shape",
        "shape-slider",
        "0",
        "100",
        "1",
        $int.to_string(model.shape_slider),
        $int.to_string(model.shape_slider),
        (s) => {
          return new SetShapeSlider(
            $result.unwrap($int.parse(s), model.shape_slider),
          );
        },
      ),
      listPrepend(
        view_slider_row(
          "speed",
          "speed-slider",
          "-2",
          "2",
          "0.1",
          $float.to_string(model.speed),
          $float.to_string(model.speed) + "x",
          (s) => { return new SetSpeed(parse_rate(s, model.speed)); },
        ),
        $List$Empty$const,
      ),
    ),
  );
}

function view_error(model) {
  let $ = model.error;
  if ($ === "") {
    return $element.none();
  } else {
    let msg = $;
    return $html.pre(
      listPrepend($attr.class$("output"), $List$Empty$const),
      listPrepend($html.text(msg), $List$Empty$const),
    );
  }
}

function view_reveal_code(model) {
  let $ = model.code_open;
  if ($) {
    return $element.none();
  } else {
    return $html.button(
      listPrepend(
        $attr.class$("icon-btn reveal-code"),
        listPrepend(
          $attr.attribute("title", "Show code"),
          listPrepend($event.on_click(Msg$ToggleCode$const), $List$Empty$const),
        ),
      ),
      listPrepend($html.text("⟩"), $List$Empty$const),
    );
  }
}

function view_anim(model) {
  return $html.div(
    listPrepend($attr.class$("canvas-area"), $List$Empty$const),
    listPrepend(
      view_reveal_code(model),
      listPrepend(
        $html.canvas(
          listPrepend(
            $attr.id("animation-canvas"),
            listPrepend($attr.class$("canvas"), $List$Empty$const),
          ),
        ),
        listPrepend(
          view_error(model),
          listPrepend(view_controls(model), $List$Empty$const),
        ),
      ),
    ),
  );
}

function view_drawing_select(model) {
  let options = $list.append(
    $list.map(
      model.drawings,
      (d) => {
        return $html.option(
          listPrepend(
            $attr.value(d[0]),
            listPrepend(
              $attr.selected(d[0] === model.current_name),
              $List$Empty$const,
            ),
          ),
          d[0],
        );
      },
    ),
    listPrepend(
      $html.option(
        listPrepend($attr.value(new_drawing_value), $List$Empty$const),
        "+ New Drawing",
      ),
      $List$Empty$const,
    ),
  );
  return $html.select(
    listPrepend(
      $attr.class$("drawing-select"),
      listPrepend(
        $attr.attribute("data-test-id", "drawing-select"),
        listPrepend(
          $attr.value(model.current_name),
          listPrepend(
            $event.on_change((var0) => { return new SelectDrawing(var0); }),
            $List$Empty$const,
          ),
        ),
      ),
    ),
    options,
  );
}

export function view(model) {
  let _block;
  let $ = model.code_open;
  if ($) {
    _block = "app";
  } else {
    _block = "app code-hidden";
  }
  let app_class = _block;
  return $html.div(
    listPrepend($attr.class$(app_class), $List$Empty$const),
    listPrepend(
      $html.div(
        listPrepend($attr.class$("code-col"), $List$Empty$const),
        listPrepend(
          view_drawing_select(model),
          listPrepend(
            $editor.view_panel(Msg$ToggleCode$const),
            $List$Empty$const,
          ),
        ),
      ),
      listPrepend(view_anim(model), $List$Empty$const),
    ),
  );
}

export function main() {
  let app = $lustre.application(init, update, view);
  let $ = $lustre.start(app, "#app", undefined);
  if (!($ instanceof Ok)) {
    throw makeError(
      "let_assert",
      FILEPATH,
      "app",
      434,
      "main",
      "Pattern match failed, no pattern matched the value.",
      {
        value: $,
        start: 15018,
        end: 15067,
        pattern_start: 15029,
        pattern_end: 15034
      }
    )
  }
  return undefined;
}
