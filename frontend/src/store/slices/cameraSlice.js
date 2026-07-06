export function createCameraSlice(set) {
  return {
    camera: {
      activeStreamId: 'front',
      streamState: 'connecting',
      isRecording: false,
      recordingDuration: 0,
      isMuted: false,
      fps: 0,
      bitrate: 0,
    },

    setActiveStream: (streamId) =>
      set((state) => ({
        camera: { ...state.camera, activeStreamId: streamId, streamState: 'connecting' },
      })),

    setStreamState: (streamState) =>
      set((state) => ({
        camera: { ...state.camera, streamState },
      })),

    toggleRecording: () =>
      set((state) => ({
        camera: {
          ...state.camera,
          isRecording: !state.camera.isRecording,
          recordingDuration: 0,
        },
      })),

    toggleMute: () =>
      set((state) => ({
        camera: { ...state.camera, isMuted: !state.camera.isMuted },
      })),

    setCameraFps: (fps) =>
      set((state) => ({
        camera: { ...state.camera, fps },
      })),

    setBitrate: (bitrate) =>
      set((state) => ({
        camera: { ...state.camera, bitrate },
      })),
  };
}
