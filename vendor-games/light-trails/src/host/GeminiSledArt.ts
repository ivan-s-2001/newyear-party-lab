import Phaser from "phaser";
import { sledFrames } from "./GeminiSledFrames.js";
import type { LightTrailsPlayerState } from "../protocol.js";
import type { ArenaLayout } from "./LightTrailsRenderer.js";

let serial = 0;

function recolorInk(source: string, playerColor: string): string {
  const r = Number.parseInt(source.slice(1,3),16);
  const g = Number.parseInt(source.slice(3,5),16);
  const b = Number.parseInt(source.slice(5,7),16);
  // Only vermilion and red shadow patches change. The face, cream stripes,
  // golden hardware and dark runners remain the artist's original colours.
  if (!(r > g*1.4 && r > b*1.4 && g < 111 && r > 112)) return source;
  const color = /^#[0-9a-f]{6}$/i.test(playerColor) ? playerColor : '#c13f2e';
  const base = [1,3,5].map(i=>Number.parseInt(color.slice(i,i+2),16));
  const depth = Math.max(.60,Math.min(1.05,r/193));
  return '#' + base.map((v,i)=>Math.round(Math.min(255,v*depth+[24,56,72][i]*(1-Math.min(1,depth)))).toString(16).padStart(2,'0')).join('');
}

/** Each generated frame is a real transparent SVG; the texture only rasterizes
 * for Phaser's canvas on this machine. Input controls which pose is shown. */
export class GeminiSledArt {
  private readonly prefix = `ny-gemini-sled-${++serial}`;
  private readonly requested = new Set<string>();
  private readonly loaded = new Set<string>();
  private readonly sprites = new Map<string, Phaser.GameObjects.Image>();
  private disposed = false;

  constructor(private readonly scene: Phaser.Scene) {}

  private key(color: string, pose: number): string {
    return `${this.prefix}-${color.replace(/[^0-9a-f]/gi,'')}-${pose}`;
  }
  private prepare(color: string): void {
    sledFrames.forEach((frame, pose) => {
      const key=this.key(color,pose);
      if(this.requested.has(key))return;
      this.requested.add(key);
      const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="320" height="128" viewBox="0 0 320 128">${frame.replace(/#[0-9A-Fa-f]{6}/g,value=>recolorInk(value,color))}</svg>`;
      const img = new Image();
      img.onload = () => {
        if(this.disposed)return;
        if(!this.scene.textures.exists(key))this.scene.textures.addImage(key,img);
        this.loaded.add(key);
      };
      // The procedural renderer remains available if an image cannot load.
      img.onerror = () => undefined;
      img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
    });
  }
  beginFrame(): void { for(const item of this.sprites.values())item.setVisible(false); }
  show(layout:ArenaLayout,player:LightTrailsPlayerState,x:number,y:number,angle:number,reduceMotion:boolean): boolean {
    this.prepare(player.color);
    const pose=reduceMotion?0:player.turnInput<0?1:player.turnInput>0?2:0;
    const key=this.key(player.color,pose);
    if(!this.loaded.has(key))return false;
    let item=this.sprites.get(player.playerId);
    if(!item){item=this.scene.add.image(0,0,key).setDepth(1).setOrigin(.5);this.sprites.set(player.playerId,item);}
    else if(item.texture.key!==key)item.setTexture(key);
    item.setPosition(layout.x+x*layout.scale,layout.y+y*layout.scale)
      .setRotation(angle).setDisplaySize(36*layout.scale,14.4*layout.scale).setVisible(true);
    return true;
  }
  destroy(): void {
    this.disposed=true;
    for(const item of this.sprites.values())if(item.scene)item.destroy();
    this.sprites.clear();
    for(const key of this.loaded)if(this.scene.textures.exists(key))this.scene.textures.remove(key);
    this.loaded.clear();this.requested.clear();
  }
}
