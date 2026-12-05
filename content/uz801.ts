export const OPENSTICK_IMAGE = "https://github.com/LongQT-sea/OpenStick-Builder/releases/tag/v1.2"

const SAVED_PARTITIONS = "fsc fsg modem modemst1 modemst2 persist sec"

export const UZ801_COMMANDS = {
  check: ["adb shell getprop ro.board.platform"],
  backup: [
    ["adb pull /dev/block/mmcblk0 mmcblk0.img"],
    ["adb pull /dev/block/mmcblk0 mmcblk0-second.img", "shasum -a 256 mmcblk0.img mmcblk0-second.img"],
    [`for p in ${SAVED_PARTITIONS}; do`, "  adb pull /dev/block/bootdevice/by-name/$p $p.bin", "done"],
  ],
  flash: [
    ["adb reboot bootloader"],
    ["fastboot flash aboot aboot.mbn", "fastboot erase boot", "fastboot reboot"],
    ["fastboot flash partition gpt_both0.bin"],
    [
      "for p in aboot hyp rpm sbl1 tz; do",
      "  fastboot flash $p $p.mbn",
      "done",
      "fastboot flash boot boot.bin",
      "fastboot flash rootfs rootfs.bin",
    ],
    [`for p in ${SAVED_PARTITIONS}; do`, "  fastboot flash $p $p.bin", "done"],
    ["fastboot reboot"],
  ],
  boot: [[], ["sudo resize2fs /dev/disk/by-partlabel/rootfs"]],
  login: ["ssh user@192.168.100.1"],
  mac: [
    ["screen /dev/cu.usbmodem* 115200"],
    [
      "sed -i 's/ENABLE_RNDIS=1/ENABLE_RNDIS=0/' /etc/msm8916-usb-gadget.conf",
      "sed -i 's/ENABLE_NCM=0/ENABLE_NCM=1/' /etc/msm8916-usb-gadget.conf",
    ],
    ["reboot"],
  ],
} as const
