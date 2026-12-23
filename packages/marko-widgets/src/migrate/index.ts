import type { Visitor } from "@marko/compiler/babel-types";

import scriptMarkoInit from "./script-marko-init";
import wBind from "./w-bind";
import wBodyDirective from "./w-body-directive";
import wConfigDirective from "./w-config-directive";
import wFor from "./w-for";
import wIdDirective from "./w-id-directive";
import wOn from "./w-on";
import wPreserveDirectives from "./w-preserve-directives";
import widgetReference from "./widget-reference";

export default [
  scriptMarkoInit,
  wBind,
  wBodyDirective,
  wConfigDirective,
  wOn,
  wFor,
  wIdDirective,
  widgetReference,
  wPreserveDirectives,
] satisfies Visitor[];
