// Opens an FBX file on its own core, so she keeps moving meanwhile, however big the file is. Built with `npm run build:fbx` into beta/fbx/worker.js.
import { Texture, TextureLoader } from 'three';
import { FBXLoader } from '../vendor/FBXLoader.js';
import { retarget } from './retarget.js';
self.window = self;
TextureLoader.prototype.load = () => new Texture();   // only the movement is wanted: its pictures are never opened
URL.createObjectURL = () => '';
self.onmessage = ({ data: { file, name } }) => {
  try {
    let asset; try { const l = new FBXLoader(); l.motionOnly = true; asset = l.parse(file, ''); }
    catch (e) { console.warn(e); throw Object.assign(Error(/not supported/.test(e?.message) ? 'This FBX is too old. Save it as FBX 2014 or newer.' : 'This file could not be read as FBX.'), { friendly: true }); }
    self.postMessage(retarget(asset, name));
  } catch (e) { console.warn(e); self.postMessage({ error: e?.friendly ? e.message : 'The movement in this file could not be read.' }); }
};
