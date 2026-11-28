"use strict";

import { Package, TransitionEffect } from "qcobjects";

export class MainTransitionEffect extends TransitionEffect {
  duration = 780;
  defaultParams: /* partial by design; base class supplies the rest */ any = {
    alphaFrom: 0,
    alphaTo: 1
  };

  effects = ["Fade", "MoveYInFromBottom"];
  fitToHeight = true;
}

export class SlideLeftTransitionEffect extends TransitionEffect {
  duration = 450;

  effects = ["Fade", "MoveXInFromLeft"];
  fitToWidth = true;
}

export class SlideRightTransitionEffect extends TransitionEffect {
  duration = 450;

  effects = ["Fade", "MoveXInFromRight"];
  fitToWidth = true;
}

Package("org.quickcorp.custom.effects", [
  MainTransitionEffect,
  SlideLeftTransitionEffect,
  SlideRightTransitionEffect
]);
