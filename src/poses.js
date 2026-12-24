// clips: files in public/animations. With two, the first plays once and the second repeats.
// view: height in metres shown, aspect: width / height, turn: which way he faces, x and y: where the camera points.
export const poses = {
  desk: { clips: ['Typing'], view: 1.9, aspect: 0.6, turn: 1.83 },
  look: { clips: ['LookingInspection'], view: 2, aspect: 0.6, turn: -0.5 },
  kneel: { clips: ['KneelingInspection'], view: 1.25, aspect: 1, turn: -0.35, x: -0.1 },
  stand: { clips: ['Standing_Idle'], view: 2, aspect: 0.5, turn: -0.35 },
  welcome: { clips: ['Waving', 'HappyIdle'], view: 2.08, aspect: 0.64, turn: 0.25 },
  sit: { clips: ['sitting'], view: 1.05, aspect: 1.35, turn: -0.3, x: -0.12, y: -0.06 },
  wave: { clips: ['Waving'], view: 2.08, aspect: 0.64, turn: 0.25 },
  wait: { clips: ['Bored'], view: 2, aspect: 0.6, turn: -0.3 },
  fall: { clips: ['Falling_Idle'], view: 1.8, aspect: 1, turn: 0.3, y: 0.15 },
};
