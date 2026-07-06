export const CAMERA_STREAMS = [
  { id: 'front', name: 'Front Camera', resolution: '1920x1080', fps: 30, type: 'rgb' },
  { id: 'thermal', name: 'Thermal', resolution: '640x480', fps: 15, type: 'thermal' },
  { id: 'depth', name: 'Depth Sensor', resolution: '1280x720', fps: 30, type: 'depth' },
];

export const CAMERA_DEFAULTS = {
  activeStreamId: 'front',
};
