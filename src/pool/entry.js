// The pool game inside the app: the same game files plus the app's own model reader (VRM, GLB, FBX, PMX, archives).
import { openModel } from '../importer.js';
import { glbToVrm } from '../glbrig.js';
import { records } from '../../beta/storage.js';
window.__poolTools = { open: openModel, rig: glbToVrm };

import('./game.js');
