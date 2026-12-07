export const mavlinkButtonsPerBitfield = 16

export const mavlinkButtonInputId = (index: number): string => `inputs/mavlink/btn${index}`

// The joystick configuration already offers these as MAVLink MANUAL_CONTROL button functions
export const isMavlinkButtonInput = (id: string): boolean => id.startsWith('inputs/mavlink/btn')
