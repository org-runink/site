/** Plate coordinates stay independent of responsive cropping and panorama scroll. */
export const FACE_DOOR = { x: 760, y: 662, plateWidth: 1920, plateHeight: 1088 } as const;
export const FACE_ENTRY_MS = 1600;
export function doorOnScreen(rect: { left: number; top: number; width: number; height: number }) {
  return {
    x: rect.left + (rect.width * FACE_DOOR.x) / FACE_DOOR.plateWidth,
    y: rect.top + (rect.height * FACE_DOOR.y) / FACE_DOOR.plateHeight,
  };
}
