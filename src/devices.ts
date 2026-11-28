// All hardware geometry is in millimetres, taken from published dimensions.
// The page multiplies by --s (pixels per millimetre), so every phone is
// drawn at true size relative to the others.

export type Btn = { side: 'left' | 'right' | 'top'; at: number; len: number; round?: boolean };

export type Device = {
  id: string;
  name: string;
  w: number;
  h: number;
  r: number;
  band: number;
  bandCss: string;
  btnCss: string;
  front: 'black' | 'white';
  screen: { w: number; h: number; r: number; top: number };
  logical: { w: number; h: number };
  home?: { d: number; bottom: number; kind: 'square' | 'touchid' };
  earpiece?: { w: number; top: number };
  camera?: { d: number; top: number; dx: number };
  cutout?: 'notch' | 'island';
  buttons: Btn[];
};

const chrome =
  'linear-gradient(135deg,#fdfdfd 0%,#9fa2a7 18%,#f4f4f5 40%,#8a8d92 62%,#ececed 82%,#b4b6ba 100%)';
const steel =
  'linear-gradient(135deg,#f2f2f3 0%,#6f7277 16%,#fbfbfb 34%,#5f6267 55%,#e4e4e6 78%,#7d8085 100%)';
const silver =
  'linear-gradient(135deg,#fafafa 0%,#c6c7ca 22%,#f4f4f5 46%,#b8b9bd 70%,#f0f0f1 100%)';
const steelX =
  'linear-gradient(135deg,#ffffff 0%,#a7a9ae 14%,#f7f7f8 32%,#8f9196 55%,#e9e9eb 76%,#a2a4a9 100%)';
const blue12 =
  'linear-gradient(135deg,#5b86ad 0%,#1b3f60 20%,#4f7ba3 44%,#173755 66%,#4c769c 86%,#1e4263 100%)';
const purple14 =
  'linear-gradient(135deg,#a597b1 0%,#3e3646 18%,#8e809b 40%,#352e3d 62%,#7f728b 84%,#463d50 100%)';
const orange17 =
  'linear-gradient(135deg,#ffb07a 0%,#d2531a 22%,#ff9a52 44%,#c24811 66%,#f7883c 86%,#d95c1f 100%)';

const btn = (base: string) => base;

export const devices: Record<string, Device> = {
  iphone: {
    id: 'iphone',
    name: 'iPhone',
    w: 61,
    h: 115,
    r: 10,
    band: 1.5,
    bandCss: chrome,
    btnCss: btn('linear-gradient(90deg,#8d9095,#f2f2f3,#9a9da2)'),
    front: 'black',
    screen: { w: 49.3, h: 74, r: 0, top: 20 },
    logical: { w: 320, h: 480 },
    home: { d: 11, bottom: 10.5, kind: 'square' },
    earpiece: { w: 10, top: 10 },
    buttons: [
      { side: 'top', at: 44, len: 9 },
      { side: 'left', at: 13, len: 5 },
      { side: 'left', at: 23, len: 15 },
    ],
  },
  iphone4: {
    id: 'iphone4',
    name: 'iPhone 4',
    w: 58.6,
    h: 115.2,
    r: 8.4,
    band: 1.6,
    bandCss: steel,
    btnCss: btn('linear-gradient(90deg,#6c6f74,#f4f4f5,#7a7d82)'),
    front: 'black',
    screen: { w: 49.3, h: 74, r: 0, top: 20.6 },
    logical: { w: 320, h: 480 },
    home: { d: 10, bottom: 10.3, kind: 'square' },
    earpiece: { w: 9, top: 10.4 },
    camera: { d: 2.2, top: 10.4, dx: -9 },
    buttons: [
      { side: 'top', at: 41, len: 9 },
      { side: 'left', at: 13, len: 4.5 },
      { side: 'left', at: 23, len: 5, round: true },
      { side: 'left', at: 32, len: 5, round: true },
    ],
  },
  iphone5s: {
    id: 'iphone5s',
    name: 'iPhone 5s',
    w: 58.6,
    h: 123.8,
    r: 8.6,
    band: 1.2,
    bandCss: silver,
    btnCss: btn('linear-gradient(90deg,#b5b6ba,#fbfbfb,#c2c3c6)'),
    front: 'white',
    screen: { w: 49.8, h: 88.5, r: 0, top: 17.2 },
    logical: { w: 320, h: 568 },
    home: { d: 10.2, bottom: 9.2, kind: 'touchid' },
    earpiece: { w: 9, top: 9.2 },
    camera: { d: 2, top: 5.2, dx: 0 },
    buttons: [
      { side: 'top', at: 41, len: 9 },
      { side: 'left', at: 13, len: 4.5 },
      { side: 'left', at: 23, len: 5, round: true },
      { side: 'left', at: 32, len: 5, round: true },
    ],
  },
  iphonex: {
    id: 'iphonex',
    name: 'iPhone X',
    w: 70.9,
    h: 143.6,
    r: 10.8,
    band: 1.25,
    bandCss: steelX,
    btnCss: btn('linear-gradient(90deg,#8f9196,#ffffff,#9fa1a6)'),
    front: 'black',
    screen: { w: 62.3, h: 134.9, r: 6.5, top: 4.35 },
    logical: { w: 375, h: 812 },
    cutout: 'notch',
    buttons: [
      { side: 'left', at: 19, len: 5 },
      { side: 'left', at: 29, len: 9.5 },
      { side: 'left', at: 41, len: 9.5 },
      { side: 'right', at: 33, len: 16 },
    ],
  },
  iphone12: {
    id: 'iphone12',
    name: 'iPhone 12',
    w: 71.5,
    h: 146.7,
    r: 11,
    band: 1.45,
    bandCss: blue12,
    btnCss: btn('linear-gradient(90deg,#173755,#5b86ad,#1b3f60)'),
    front: 'black',
    screen: { w: 65.1, h: 140.9, r: 7.9, top: 2.9 },
    logical: { w: 390, h: 844 },
    cutout: 'notch',
    buttons: [
      { side: 'left', at: 20, len: 5 },
      { side: 'left', at: 30, len: 10 },
      { side: 'left', at: 43, len: 10 },
      { side: 'right', at: 35, len: 16 },
    ],
  },
  iphone14pro: {
    id: 'iphone14pro',
    name: 'iPhone 14 Pro',
    w: 71.5,
    h: 147.5,
    r: 12.2,
    band: 1.45,
    bandCss: purple14,
    btnCss: btn('linear-gradient(90deg,#352e3d,#a597b1,#3e3646)'),
    front: 'black',
    screen: { w: 65.3, h: 141.6, r: 9.1, top: 2.95 },
    logical: { w: 393, h: 852 },
    cutout: 'island',
    buttons: [
      { side: 'left', at: 21, len: 5 },
      { side: 'left', at: 31, len: 10 },
      { side: 'left', at: 44, len: 10 },
      { side: 'right', at: 36, len: 16 },
    ],
  },
  iphone17pro: {
    id: 'iphone17pro',
    name: 'iPhone 17 Pro',
    w: 71.9,
    h: 150,
    r: 12.6,
    band: 1.3,
    bandCss: orange17,
    btnCss: btn('linear-gradient(90deg,#c24811,#ffb07a,#d2531a)'),
    front: 'black',
    screen: { w: 67.4, h: 146.5, r: 10.4, top: 1.75 },
    logical: { w: 402, h: 874 },
    cutout: 'island',
    buttons: [
      { side: 'left', at: 22, len: 6 },
      { side: 'left', at: 33, len: 11 },
      { side: 'left', at: 47, len: 11 },
      { side: 'right', at: 37, len: 16 },
      { side: 'right', at: 86, len: 13 },
    ],
  },
};
