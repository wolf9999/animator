//# sourceMappingURL=render.mjs.map
import * as $float from "../gleam_stdlib/gleam/float.mjs";
import * as $int from "../gleam_stdlib/gleam/int.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import {
  setDrawing as set_drawing,
  setSpeed as set_speed,
  resetClock as reset_clock,
} from "./canvas.mjs";
import {
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
  remainderInt,
  divideFloat,
  divideInt,
} from "./gleam.mjs";
import { sin, cos } from "./math_ffi.mjs";
import * as $shape from "./shape.mjs";
import { Circle, ColorLine, Line, Point, Spirograph } from "./shape.mjs";

export { reset_clock, set_drawing, set_speed };

export class RenderPath extends $CustomType {
  constructor(points, thickness, color, start, end) {
    super();
    this.points = points;
    this.thickness = thickness;
    this.color = color;
    this.start = start;
    this.end = end;
  }
}
export const RenderPath$RenderPath = (points, thickness, color, start, end) =>
  new RenderPath(points, thickness, color, start, end);
export const RenderPath$isRenderPath = (value) => value instanceof RenderPath;
export const RenderPath$RenderPath$points = (value) => value.points;
export const RenderPath$RenderPath$0 = (value) => value.points;
export const RenderPath$RenderPath$thickness = (value) => value.thickness;
export const RenderPath$RenderPath$1 = (value) => value.thickness;
export const RenderPath$RenderPath$color = (value) => value.color;
export const RenderPath$RenderPath$2 = (value) => value.color;
export const RenderPath$RenderPath$start = (value) => value.start;
export const RenderPath$RenderPath$3 = (value) => value.start;
export const RenderPath$RenderPath$end = (value) => value.end;
export const RenderPath$RenderPath$4 = (value) => value.end;

const tau = 6.283185307179586;

const max_curve_points = 20_000;

/**
 * A CSS colour for a hue in degrees on the colour wheel, bright enough to show
 * on the dark canvas.
 */
export function hsl(hue) {
  let h = $float.round(hue) % 360;
  let _block;
  let $ = h < 0;
  if ($) {
    _block = h + 360;
  } else {
    _block = h;
  }
  let h$1 = _block;
  return ("hsl(" + $int.to_string(h$1)) + ", 90%, 65%)";
}

function do_range(loop$i, loop$lo, loop$acc) {
  while (true) {
    let i = loop$i;
    let lo = loop$lo;
    let acc = loop$acc;
    let $ = i < lo;
    if ($) {
      return acc;
    } else {
      loop$i = i - 1;
      loop$lo = lo;
      loop$acc = listPrepend(i, acc);
    }
  }
}

function range(lo, hi) {
  return do_range(hi, lo, $List$Empty$const);
}

/**
 * The greatest common divisor of two non-negative integers.
 */
export function gcd(loop$a, loop$b) {
  while (true) {
    let a = loop$a;
    let b = loop$b;
    if (b === 0) {
      return a;
    } else {
      loop$a = b;
      loop$b = remainderInt(a, b);
    }
  }
}

/**
 * The pen's trace for a wheel of radius rolling inside (or, if negative,
 * outside) a ring of radius fixed, from t = 0 until the curve closes.
 */
export function spirograph_points(c, fixed, rolling, pen) {
  let big = $int.absolute_value($float.round(fixed));
  let small = $int.absolute_value($float.round(rolling));
  let trips = $int.max(1, divideInt(small, $int.max(1, gcd(big, small))));
  let steps = $int.min(max_curve_points, trips * 240);
  let span = tau * $int.to_float(trips);
  let gap = fixed - rolling;
  let ratio = divideFloat(gap, rolling);
  return $list.map(
    range(0, steps),
    (i) => {
      let t = divideFloat((span * $int.to_float(i)), $int.to_float(steps));
      return new Point(
        (c.x + (gap * cos(t))) + (pen * cos(ratio * t)),
        (c.y + (gap * sin(t))) - (pen * sin(ratio * t)),
      );
    },
  );
}

/**
 * A closed polyline around a circle, starting at its rightmost point.
 */
export function circle_points(c, r) {
  let steps = 96;
  return $list.map(
    range(0, steps),
    (i) => {
      let t = divideFloat((tau * $int.to_float(i)), $int.to_float(steps));
      return new Point(c.x + (r * cos(t)), c.y + (r * sin(t)));
    },
  );
}

export function render_path(path, color) {
  let $ = path.shape;
  if ($ instanceof Line) {
    let a = $.start;
    let b = $.end;
    return new RenderPath(
      listPrepend(a, listPrepend(b, $List$Empty$const)),
      path.thickness,
      color,
      path.start,
      path.end,
    );
  } else if ($ instanceof ColorLine) {
    let a = $.start;
    let b = $.end;
    let hue = $.hue;
    return new RenderPath(
      listPrepend(a, listPrepend(b, $List$Empty$const)),
      path.thickness,
      hsl(hue),
      path.start,
      path.end,
    );
  } else if ($ instanceof Circle) {
    let c = $.center;
    let r = $.radius;
    let hue = $.hue;
    return new RenderPath(
      circle_points(c, r),
      path.thickness,
      hsl(hue),
      path.start,
      path.end,
    );
  } else {
    let c = $.center;
    let fixed = $.fixed;
    let rolling = $.rolling;
    let pen = $.pen;
    let hue = $.hue;
    return new RenderPath(
      spirograph_points(c, fixed, rolling, pen),
      path.thickness,
      hsl(hue),
      path.start,
      path.end,
    );
  }
}
