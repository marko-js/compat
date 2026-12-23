import type { Visitor } from "@marko/compiler/babel-types";

import bodyOnlyIfDirective from "./body-only-if-directive";
import dynamicAttributes from "./dynamic-attributes";
import hoistAttrTags from "./hoist-attr-tags";
import ifDirective from "./if-directive";
import includeDirective from "./include-directive";
import keyModifier from "./key-modifier";
import legacyAttributeTags from "./legacy-attribute-tags";
import loopDirective from "./loop-directive";
import nativeTagNamespacedAttribute from "./native-tag-namespaced-attribute";
import nonStandardTemplateLiterals from "./non-standard-template-literals";
import refAttribute from "./ref-attribute";
import renderCalls from "./render-calls";
import tagArguments from "./tag-arguments";

export default [
  ifDirective,
  loopDirective,
  includeDirective,
  keyModifier,
  refAttribute,
  legacyAttributeTags,
  renderCalls,
  dynamicAttributes,
  bodyOnlyIfDirective,
  nonStandardTemplateLiterals,
  nativeTagNamespacedAttribute,
  tagArguments,
  hoistAttrTags,
] satisfies Visitor[];
