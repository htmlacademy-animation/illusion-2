export default class SmilAnimationManager {
  constructor() {
    this.screenAnimations = {};
    this.globalAnimations = [];
    this.activeScreenId = null;

    this.init();
    this.addEventListeners();
  }


  init() {
    const screens = document.querySelectorAll(`.screen`);

    screens.forEach((screen) => {
      const svgs = this.findAnimatedSvgs(screen);

      if (svgs.length) {
        this.screenAnimations[screen.id] = svgs;

        svgs.forEach((svg) => svg.pauseAnimations());
      }
    });

    const header = document.querySelector(`.page-header`);

    if (header) {
      this.globalAnimations = this.findAnimatedSvgs(header);
    }
  }


  findAnimatedSvgs(container) {
    const svgs = container.querySelectorAll(`svg`);

    return Array.from(svgs).filter((svg) => {
      return svg.querySelector(`animate, animateTransform, animateMotion, set`);
    });
  }


  addEventListeners() {
    document.body.addEventListener(`screenChanged`, (evt) => {
      this.onScreenChanged(evt.detail);
    });
  }


  onScreenChanged(detail) {
    const activeScreenName = detail.screenName;

    if (this.activeScreenId === activeScreenName) {
      return;
    }

    for (const screenId in this.screenAnimations) {
      if (this.screenAnimations.hasOwnProperty(screenId) && screenId !== activeScreenName) {
        this.pauseScreen(screenId);
      }
    }

    this.restartScreen(activeScreenName);
    this.activeScreenId = activeScreenName;
  }


  pauseScreen(screenId) {
    const svgs = this.screenAnimations[screenId];

    if (svgs) {
      svgs.forEach((svg) => {
        if (!svg.animationsPaused()) {
          svg.pauseAnimations();
        }
      });
    }
  }


  resumeScreen(screenId) {
    const svgs = this.screenAnimations[screenId];

    if (svgs) {
      svgs.forEach((svg) => {
        if (svg.animationsPaused()) {
          svg.unpauseAnimations();
        }
      });
    }
  }


  restartScreen(screenId) {
    const svgs = this.screenAnimations[screenId];

    if (svgs) {
      svgs.forEach((svg) => {
        svg.setCurrentTime(0);
        svg.unpauseAnimations();
      });
    }
  }


  pauseAll() {
    for (const screenId in this.screenAnimations) {
      if (this.screenAnimations.hasOwnProperty(screenId)) {
        this.pauseScreen(screenId);
      }
    }

    this.globalAnimations.forEach((svg) => svg.pauseAnimations());
  }


  resumeAll() {
    for (const screenId in this.screenAnimations) {
      if (this.screenAnimations.hasOwnProperty(screenId)) {
        this.resumeScreen(screenId);
      }
    }

    this.globalAnimations.forEach((svg) => svg.unpauseAnimations());
  }


  beginElement(animationId) {
    const el = document.getElementById(animationId);

    if (el && el.beginElement) {
      el.beginElement();
    }
  }


  endElement(animationId) {
    const el = document.getElementById(animationId);

    if (el && el.endElement) {
      el.endElement();
    }
  }
}
