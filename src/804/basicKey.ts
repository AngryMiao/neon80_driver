// Keycodes starting with _ are not real keycodes.
// They are used to version constants used in
// advanced keycodes.
export const basicKey = {
  _QK_MODS: 0x0100,
  _QK_MODS_MAX: 0x1fff,
  _QK_MOD_TAP: 0x2000,
  _QK_MOD_TAP_MAX: 0x3fff,
  _QK_LAYER_TAP: 0x4000,
  _QK_LAYER_TAP_MAX: 0x4fff,
  _QK_LAYER_MOD: 0x5000,
  _QK_LAYER_MOD_MAX: 0x51ff,
  _QK_TO: 0x5200,
  _QK_TO_MAX: 0x521f,
  _QK_MOMENTARY: 0x5220,
  _QK_MOMENTARY_MAX: 0x523f,
  _QK_DEF_LAYER: 0x5240,
  _QK_DEF_LAYER_MAX: 0x525f,
  _QK_TOGGLE_LAYER: 0x5260,
  _QK_TOGGLE_LAYER_MAX: 0x527f,
  _QK_ONE_SHOT_LAYER: 0x5280,
  _QK_ONE_SHOT_LAYER_MAX: 0x529f,
  _QK_ONE_SHOT_MOD: 0x52a0,
  _QK_ONE_SHOT_MOD_MAX: 0x52bf,
  _QK_LAYER_TAP_TOGGLE: 0x52c0,
  _QK_LAYER_TAP_TOGGLE_MAX: 0x52df,
  _QK_LAYER_MOD_MASK: 0x1f,
  _QK_MACRO: 0x7700,
  _QK_MACRO_MAX: 0x777f,
  _QK_KB: 0x7e00,
  _QK_KB_MAX: 0x7eff,
  KC_NO: 0x0000,
  KC_TRNS: 0x0001,
  KC_A: 0x0004,
  KC_B: 0x0005,
  KC_C: 0x0006,
  KC_D: 0x0007,
  KC_E: 0x0008,
  KC_F: 0x0009,
  KC_G: 0x000a,
  KC_H: 0x000b,
  KC_I: 0x000c,
  KC_J: 0x000d,
  KC_K: 0x000e,
  KC_L: 0x000f,
  KC_M: 0x0010,
  KC_N: 0x0011,
  KC_O: 0x0012,
  KC_P: 0x0013,
  KC_Q: 0x0014,
  KC_R: 0x0015,
  KC_S: 0x0016,
  KC_T: 0x0017,
  KC_U: 0x0018,
  KC_V: 0x0019,
  KC_W: 0x001a,
  KC_X: 0x001b,
  KC_Y: 0x001c,
  KC_Z: 0x001d,
  KC_1: 0x001e,
  KC_2: 0x001f,
  KC_3: 0x0020,
  KC_4: 0x0021,
  KC_5: 0x0022,
  KC_6: 0x0023,
  KC_7: 0x0024,
  KC_8: 0x0025,
  KC_9: 0x0026,
  KC_0: 0x0027,
  KC_ENT: 0x0028,
  KC_ESC: 0x0029,
  KC_BSPC: 0x002a,
  KC_TAB: 0x002b,
  KC_SPC: 0x002c,
  KC_MINS: 0x002d,
  KC_EQL: 0x002e,
  KC_LBRC: 0x002f,
  KC_RBRC: 0x0030,
  KC_BSLS: 0x0031,
  KC_NUHS: 0x0032,
  KC_SCLN: 0x0033,
  KC_QUOT: 0x0034,
  KC_GRV: 0x0035,
  KC_COMM: 0x0036,
  KC_DOT: 0x0037,
  KC_SLSH: 0x0038,
  KC_CAPS: 0x0039,
  KC_F1: 0x003a,
  KC_F2: 0x003b,
  KC_F3: 0x003c,
  KC_F4: 0x003d,
  KC_F5: 0x003e,
  KC_F6: 0x003f,
  KC_F7: 0x0040,
  KC_F8: 0x0041,
  KC_F9: 0x0042,
  KC_F10: 0x0043,
  KC_F11: 0x0044,
  KC_F12: 0x0045,
  KC_PSCR: 0x0046,
  KC_SLCK: 0x0047,
  KC_PAUS: 0x0048,
  KC_INS: 0x0049,
  KC_HOME: 0x004a,
  KC_PGUP: 0x004b,
  KC_DEL: 0x004c,
  KC_END: 0x004d,
  KC_PGDN: 0x004e,
  KC_RGHT: 0x004f,
  KC_LEFT: 0x0050,
  KC_DOWN: 0x0051,
  KC_UP: 0x0052,
  KC_NLCK: 0x0053,
  KC_PSLS: 0x0054,
  KC_PAST: 0x0055,
  KC_PMNS: 0x0056,
  KC_PPLS: 0x0057,
  KC_PENT: 0x0058,
  KC_P1: 0x0059,
  KC_P2: 0x005a,
  KC_P3: 0x005b,
  KC_P4: 0x005c,
  KC_P5: 0x005d,
  KC_P6: 0x005e,
  KC_P7: 0x005f,
  KC_P8: 0x0060,
  KC_P9: 0x0061,
  KC_P0: 0x0062,
  KC_PDOT: 0x0063,
  KC_NUBS: 0x0064,
  KC_APP: 0x0065,
  KC_POWER: 0x0066,
  KC_PEQL: 0x0067,
  KC_F13: 0x0068,
  KC_F14: 0x0069,
  KC_F15: 0x006a,
  KC_F16: 0x006b,
  KC_F17: 0x006c,
  KC_F18: 0x006d,
  KC_F19: 0x006e,
  KC_F20: 0x006f,
  KC_F21: 0x0070,
  KC_F22: 0x0071,
  KC_F23: 0x0072,
  KC_F24: 0x0073,
  KC_EXECUTE: 0x0074,
  KC_HELP: 0x0075,
  KC_MENU: 0x0076,
  KC_SELECT: 0x0077,
  KC_STOP: 0x0078,
  KC_AGAIN: 0x0079,
  KC_UNDO: 0x007a,
  KC_CUT: 0x007b,
  KC_COPY: 0x007c,
  KC_PASTE: 0x007d,
  KC_FIND: 0x007e,
  KC_LCAP: 0x0082,
  KC_LNUM: 0x0083,
  KC_LSCR: 0x0084,
  KC_PCMM: 0x0085,
  KC_KP_EQUAL_AS400: 0x0086,
  KC_RO: 0x0087,
  KC_KANA: 0x0088,
  KC_JYEN: 0x0089,
  KC_HENK: 0x008a,
  KC_MHEN: 0x008b,
  KC_INT6: 0x008c,
  KC_INT7: 0x008d,
  KC_INT8: 0x008e,
  KC_INT9: 0x008f,
  KC_HAEN: 0x0090,
  KC_HANJ: 0x0091,
  KC_LANG3: 0x0092,
  KC_LANG4: 0x0093,
  KC_LANG5: 0x0094,
  KC_LANG6: 0x0095,
  KC_LANG7: 0x0096,
  KC_LANG8: 0x0097,
  KC_LANG9: 0x0098,
  KC_ERAS: 0x0099,
  KC_SYSREQ: 0x009a,
  KC_CANCEL: 0x009b,
  KC_CLR: 0x009c,
  KC_CLEAR: 0x009c,
  KC_PRIOR: 0x009d,
  KC_OUT: 0x00a0,
  KC_OPER: 0x00a1,
  KC_CLEAR_AGAIN: 0x00a2,
  KC_CRSEL: 0x00a3,
  KC_EXSEL: 0x00a4,
  KC_PWR: 0x00a5,
  KC_SLEP: 0x00a6,
  KC_WAKE: 0x00a7,
  KC_MUTE: 0x00a8,
  KC_VOLU: 0x00a9,
  KC_VOLD: 0x00aa,
  KC_MNXT: 0x00ab,
  KC_MPRV: 0x00ac,
  KC_MSTP: 0x00ad,
  KC_MPLY: 0x00ae,
  KC_MSEL: 0x00af,
  KC_EJCT: 0x00b0,
  KC_MAIL: 0x00b1,
  KC_CALC: 0x00b2,
  KC_MYCM: 0x00b3,
  KC_WWW_SEARCH: 0x00b4,
  KC_WWW_HOME: 0x00b5,
  KC_WWW_BACK: 0x00b6,
  KC_WWW_FORWARD: 0x00b7,
  KC_WWW_STOP: 0x00b8,
  KC_WWW_REFRESH: 0x00b9,
  KC_WWW_FAVORITES: 0x00ba,
  KC_MFFD: 0x00bb,
  KC_MRWD: 0x00bc,
  KC_BRIU: 0x00bd,
  KC_BRID: 0x00be,
  KC_MS_UP: 0x00cd,
  KC_MS_DOWN: 0x00ce,
  KC_MS_LEFT: 0x00cf,
  KC_MS_RIGHT: 0x00d0,
  KC_MS_BTN1: 0x00d1,
  KC_MS_BTN2: 0x00d2,
  KC_MS_BTN3: 0x00d3,
  KC_MS_BTN4: 0x00d4,
  KC_MS_BTN5: 0x00d5,
  KC_MS_BTN6: 0x00d6,
  KC_MS_BTN7: 0x00d7,
  KC_MS_BTN8: 0x00d8,
  KC_MS_WH_UP: 0x00d9,
  KC_MS_WH_DOWN: 0x00da,
  KC_MS_WH_LEFT: 0x00db,
  KC_MS_WH_RIGHT: 0x00dc,
  KC_MS_ACCEL0: 0x00dd,
  KC_MS_ACCEL1: 0x00de,
  KC_MS_ACCEL2: 0x00df,
  KC_LCTL: 0x00e0,
  KC_LSFT: 0x00e1,
  KC_LALT: 0x00e2,
  KC_LGUI: 0x00e3,
  KC_RCTL: 0x00e4,
  KC_RSFT: 0x00e5,
  KC_RALT: 0x00e6,
  KC_RGUI: 0x00e7,
  RESET: 0x7c00,
  DEBUG: 0x7c02,
  MAGIC_TOGGLE_NKRO: 0x7013,
  KC_GESC: 0x7c16,
  KC_ASUP: 0x7c11,
  KC_ASDN: 0x7c10,
  KC_ASRP: 0x7c12,
  KC_ASTG: 0x7c15,
  KC_ASON: 0x7c13,
  KC_ASOFF: 0x7c14,
  AU_ON: 0x7480,
  AU_OFF: 0x7481,
  AU_TOG: 0x7482,
  CLICKY_TOGGLE: 0x748a,
  CLICKY_ENABLE: 0x748b,
  CLICKY_DISABLE: 0x748c,
  CLICKY_UP: 0x748d,
  CLICKY_DOWN: 0x748e,
  CLICKY_RESET: 0x748f,
  MU_ON: 0x7490,
  MU_OFF: 0x7491,
  MU_TOG: 0x7492,
  MU_MOD: 0x7493,
  MI_ON: 0x7100,
  MI_OFF: 0x7101,
  MI_TOG: 0x7102,
  MI_C: 0x7110,
  MI_Cs: 0x7111,
  MI_D: 0x7112,
  MI_Ds: 0x7113,
  MI_E: 0x7114,
  MI_F: 0x7115,
  MI_Fs: 0x7116,
  MI_G: 0x7117,
  MI_Gs: 0x7118,
  MI_A: 0x7119,
  MI_As: 0x711a,
  MI_B: 0x711b,
  MI_C_1: 0x7120,
  MI_Cs_1: 0x7121,
  MI_D_1: 0x7122,
  MI_Ds_1: 0x7123,
  MI_E_1: 0x7124,
  MI_F_1: 0x7125,
  MI_Fs_1: 0x7126,
  MI_G_1: 0x7127,
  MI_Gs_1: 0x7128,
  MI_A_1: 0x7129,
  MI_As_1: 0x712a,
  MI_B_1: 0x712b,
  MI_C_2: 0x7130,
  MI_Cs_2: 0x7131,
  MI_D_2: 0x7132,
  MI_Ds_2: 0x7133,
  MI_E_2: 0x7134,
  MI_F_2: 0x7135,
  MI_Fs_2: 0x7136,
  MI_G_2: 0x7137,
  MI_Gs_2: 0x7138,
  MI_A_2: 0x7139,
  MI_As_2: 0x713a,
  MI_B_2: 0x713b,
  MI_C_3: 0x7140,
  MI_Cs_3: 0x7141,
  MI_D_3: 0x7142,
  MI_Ds_3: 0x7143,
  MI_E_3: 0x7144,
  MI_F_3: 0x7145,
  MI_Fs_3: 0x7146,
  MI_G_3: 0x7147,
  MI_Gs_3: 0x7148,
  MI_A_3: 0x7149,
  MI_As_3: 0x714a,
  MI_B_3: 0x714b,
  MI_C_4: 0x7150,
  MI_Cs_4: 0x7151,
  MI_D_4: 0x7152,
  MI_Ds_4: 0x7153,
  MI_E_4: 0x7154,
  MI_F_4: 0x7155,
  MI_Fs_4: 0x7156,
  MI_G_4: 0x7157,
  MI_Gs_4: 0x7158,
  MI_A_4: 0x7159,
  MI_As_4: 0x715a,
  MI_B_4: 0x715b,
  MI_C_5: 0x7160,
  MI_Cs_5: 0x7161,
  MI_D_5: 0x7162,
  MI_Ds_5: 0x7163,
  MI_E_5: 0x7164,
  MI_F_5: 0x7165,
  MI_Fs_5: 0x7166,
  MI_G_5: 0x7167,
  MI_Gs_5: 0x7168,
  MI_A_5: 0x7169,
  MI_As_5: 0x716a,
  MI_B_5: 0x716b,
  MI_OCT_N2: 0x7170,
  MI_OCT_N1: 0x7171,
  MI_OCT_0: 0x7172,
  MI_OCT_1: 0x7173,
  MI_OCT_2: 0x7174,
  MI_OCT_3: 0x7175,
  MI_OCT_4: 0x7176,
  MI_OCT_5: 0x7177,
  MI_OCT_6: 0x7178,
  MI_OCT_7: 0x7179,
  MI_OCTD: 0x717a,
  MI_OCTU: 0x717b,
  MI_TRNS_N6: 0x7180,
  MI_TRNS_N5: 0x7181,
  MI_TRNS_N4: 0x7182,
  MI_TRNS_N3: 0x7183,
  MI_TRNS_N2: 0x7184,
  MI_TRNS_N1: 0x7185,
  MI_TRNS_0: 0x7186,
  MI_TRNS_1: 0x7187,
  MI_TRNS_2: 0x7188,
  MI_TRNS_3: 0x7189,
  MI_TRNS_4: 0x718a,
  MI_TRNS_5: 0x718b,
  MI_TRNS_6: 0x718c,
  MI_TRNSD: 0x718d,
  MI_TRNSU: 0x718e,
  MI_VEL_0: 0x7190,
  MI_VEL_1: 0x7191,
  MI_VEL_2: 0x7192,
  MI_VEL_3: 0x7193,
  MI_VEL_4: 0x7194,
  MI_VEL_5: 0x7195,
  MI_VEL_6: 0x7196,
  MI_VEL_7: 0x7197,
  MI_VEL_8: 0x7198,
  MI_VEL_9: 0x7199,
  MI_VEL_10: 0x719a,
  MI_VELD: 0x719b,
  MI_VELU: 0x719c,
  MI_CH1: 0x71a0,
  MI_CH2: 0x71a1,
  MI_CH3: 0x71a2,
  MI_CH4: 0x71a3,
  MI_CH5: 0x71a4,
  MI_CH6: 0x71a5,
  MI_CH7: 0x71a6,
  MI_CH8: 0x71a7,
  MI_CH9: 0x71a8,
  MI_CH10: 0x71a9,
  MI_CH11: 0x71aa,
  MI_CH12: 0x71ab,
  MI_CH13: 0x71ac,
  MI_CH14: 0x71ad,
  MI_CH15: 0x71ae,
  MI_CH16: 0x71af,
  MI_CHD: 0x71b0,
  MI_CHU: 0x71b1,
  MI_ALLOFF: 0x71c0,
  MI_SUST: 0x71c1,
  MI_PORT: 0x71c2,
  MI_SOST: 0x71c3,
  MI_SOFT: 0x71c4,
  MI_LEG: 0x71c5,
  MI_MOD: 0x71c6,
  MI_MODSD: 0x71c7,
  MI_MODSU: 0x71c8,
  MI_BENDD: 0x71c9,
  MI_BENDU: 0x71ca,
  BL_ON: 0x7800,
  BL_OFF: 0x7801,
  BL_DEC: 0x7803,
  BL_INC: 0x7804,
  BL_TOGG: 0x7802,
  BL_STEP: 0x7805,
  BL_BRTG: 0x7806,
  RGB_TOG: 0x7820,
  RGB_MOD: 0x7821,
  RGB_RMOD: 0x7822,
  RGB_HUI: 0x7823,
  RGB_HUD: 0x7824,
  RGB_SAI: 0x7825,
  RGB_SAD: 0x7826,
  RGB_VAI: 0x7827,
  RGB_VAD: 0x7828,
  RGB_SPI: 0x7829,
  RGB_SPD: 0x782a,
  RGB_M_P: 0x782b,
  RGB_M_B: 0x782c,
  RGB_M_R: 0x782d,
  RGB_M_SW: 0x782e,
  RGB_M_SN: 0x782f,
  RGB_M_K: 0x7830,
  RGB_M_X: 0x7831,
  RGB_M_G: 0x7832,
  RGB_MODE_RGBTEST: 0x7833,
  VLK_TOG: 0x7c17,
  KC_LSPO: 0x7c1a,
  KC_RSPC: 0x7c1b,
  KC_SFTENT: 0x7c1e,
  OUT_AUTO: 0x7c20,
  OUT_USB: 0x7c21,
  QK_CLEAR_EEPROM: 0x7c03,
  HPT_ON: 0x7c40,
  HPT_OFF: 0x7c41,
  HPT_TOG: 0x7c42,
  HPT_RST: 0x7c43,
  HPT_FBK: 0x7c44,
  HPT_BUZ: 0x7c45,
  HPT_MODI: 0x7c46,
  HPT_MODD: 0x7c47,
  HPT_CONT: 0x7c48,
  HPT_CONI: 0x7c49,
  HPT_COND: 0x7c4a,
  HPT_DWLI: 0x7c4b,
  HPT_DWLD: 0x7c4c,
  KC_LCPO: 0x7c18,
  KC_RCPC: 0x7c19,
  KC_LAPO: 0x7c1c,
  KC_RAPC: 0x7c1d,
  CMB_ON: 0x7c50,
  CMB_OFF: 0x7c51,
  CMB_TOG: 0x7c52,
  MAGIC_SWAP_LCTL_LGUI: 0x7017,
  MAGIC_SWAP_RCTL_RGUI: 0x7019,
  MAGIC_UNSWAP_LCTL_LGUI: 0x7018,
  MAGIC_UNSWAP_RCTL_RGUI: 0x701a,
  MAGIC_SWAP_CTL_GUI: 0x701b,
  MAGIC_UNSWAP_CTL_GUI: 0x701c,
  MAGIC_TOGGLE_CTL_GUI: 0x701d,
  MAGIC_EE_HANDS_LEFT: 0x701e,
  MAGIC_EE_HANDS_RIGHT: 0x701f,
  DYN_REC_START1: 0x7c53,
  DYN_REC_START2: 0x7c54,
  DYN_REC_STOP: 0x7c55,
  DYN_MACRO_PLAY1: 0x7c56,
  DYN_MACRO_PLAY2: 0x7c57,
  FN_MO13: 0x7700,
  FN_MO23: 0x7701,
} as Record<string, number>;

export const keycodesList = [
  {
      "name": "",
      "code": "KC_NO",
      "title": "Nothing"
  },
  {
      "name": "▽",
      "code": "KC_TRNS",
      "title": "Pass-through"
  },
  {
      "name": "Esc",
      "code": "KC_ESC",
      "keys": "esc"
  },
  {
      "name": "A",
      "code": "KC_A",
      "keys": "a"
  },
  {
      "name": "B",
      "code": "KC_B",
      "keys": "b"
  },
  {
      "name": "C",
      "code": "KC_C",
      "keys": "c"
  },
  {
      "name": "D",
      "code": "KC_D",
      "keys": "d"
  },
  {
      "name": "E",
      "code": "KC_E",
      "keys": "e"
  },
  {
      "name": "F",
      "code": "KC_F",
      "keys": "f"
  },
  {
      "name": "G",
      "code": "KC_G",
      "keys": "g"
  },
  {
      "name": "H",
      "code": "KC_H",
      "keys": "h"
  },
  {
      "name": "I",
      "code": "KC_I",
      "keys": "i"
  },
  {
      "name": "J",
      "code": "KC_J",
      "keys": "j"
  },
  {
      "name": "K",
      "code": "KC_K",
      "keys": "k"
  },
  {
      "name": "L",
      "code": "KC_L",
      "keys": "l"
  },
  {
      "name": "M",
      "code": "KC_M",
      "keys": "m"
  },
  {
      "name": "N",
      "code": "KC_N",
      "keys": "n"
  },
  {
      "name": "O",
      "code": "KC_O",
      "keys": "o"
  },
  {
      "name": "P",
      "code": "KC_P",
      "keys": "p"
  },
  {
      "name": "Q",
      "code": "KC_Q",
      "keys": "q"
  },
  {
      "name": "R",
      "code": "KC_R",
      "keys": "r"
  },
  {
      "name": "S",
      "code": "KC_S",
      "keys": "s"
  },
  {
      "name": "T",
      "code": "KC_T",
      "keys": "t"
  },
  {
      "name": "U",
      "code": "KC_U",
      "keys": "u"
  },
  {
      "name": "V",
      "code": "KC_V",
      "keys": "v"
  },
  {
      "name": "W",
      "code": "KC_W",
      "keys": "w"
  },
  {
      "name": "X",
      "code": "KC_X",
      "keys": "x"
  },
  {
      "name": "Y",
      "code": "KC_Y",
      "keys": "y"
  },
  {
      "name": "Z",
      "code": "KC_Z",
      "keys": "z"
  },
  {
      "name": "!\n1",
      "code": "KC_1",
      "keys": "1"
  },
  {
      "name": "@\n2",
      "code": "KC_2",
      "keys": "2"
  },
  {
      "name": "#\n3",
      "code": "KC_3",
      "keys": "3"
  },
  {
      "name": "$\n4",
      "code": "KC_4",
      "keys": "4"
  },
  {
      "name": "%\n5",
      "code": "KC_5",
      "keys": "5"
  },
  {
      "name": "^\n6",
      "code": "KC_6",
      "keys": "6"
  },
  {
      "name": "&\n7",
      "code": "KC_7",
      "keys": "7"
  },
  {
      "name": "*\n8",
      "code": "KC_8",
      "keys": "8"
  },
  {
      "name": "(\n9",
      "code": "KC_9",
      "keys": "9"
  },
  {
      "name": ")\n0",
      "code": "KC_0",
      "keys": "0"
  },
  {
      "name": "_\n-",
      "code": "KC_MINS",
      "keys": "-"
  },
  {
      "name": "+\n=",
      "code": "KC_EQL",
      "keys": "="
  },
  {
      "name": "~\n`",
      "code": "KC_GRV",
      "keys": "`"
  },
  {
      "name": "{\n[",
      "code": "KC_LBRC",
      "keys": "["
  },
  {
      "name": "}\n]",
      "code": "KC_RBRC",
      "keys": "]"
  },
  {
      "name": "|\n\\",
      "code": "KC_BSLS",
      "keys": "\\",
      "width": 1500
  },
  {
      "name": ":\n;",
      "code": "KC_SCLN",
      "keys": ";"
  },
  {
      "name": "\"\n'",
      "code": "KC_QUOT",
      "keys": "'"
  },
  {
      "name": "<\n,",
      "code": "KC_COMM",
      "keys": ","
  },
  {
      "name": ">\n.",
      "code": "KC_DOT",
      "keys": "."
  },
  {
      "name": "?\n/",
      "code": "KC_SLSH",
      "keys": "/"
  },
  {
      "name": "=",
      "code": "KC_PEQL"
  },
  {
      "name": ",",
      "code": "KC_PCMM"
  },
  {
      "name": "F1",
      "code": "KC_F1"
  },
  {
      "name": "F2",
      "code": "KC_F2"
  },
  {
      "name": "F3",
      "code": "KC_F3"
  },
  {
      "name": "F4",
      "code": "KC_F4"
  },
  {
      "name": "F5",
      "code": "KC_F5"
  },
  {
      "name": "F6",
      "code": "KC_F6"
  },
  {
      "name": "F7",
      "code": "KC_F7"
  },
  {
      "name": "F8",
      "code": "KC_F8"
  },
  {
      "name": "F9",
      "code": "KC_F9"
  },
  {
      "name": "F10",
      "code": "KC_F10"
  },
  {
      "name": "F11",
      "code": "KC_F11"
  },
  {
      "name": "F12",
      "code": "KC_F12"
  },
  {
      "name": "Print Screen",
      "code": "KC_PSCR",
      "shortName": "Print"
  },
  {
      "name": "Scroll Lock",
      "code": "KC_SLCK",
      "shortName": "Scroll"
  },
  {
      "name": "Pause",
      "code": "KC_PAUS"
  },
  {
      "name": "Tab",
      "code": "KC_TAB",
      "keys": "tab",
      "width": 1500
  },
  {
      "name": "Backspace",
      "code": "KC_BSPC",
      "keys": "backspace",
      "width": 2000,
      "shortName": "Bksp"
  },
  {
      "name": "Insert",
      "code": "KC_INS",
      "keys": "insert",
      "shortName": "Ins"
  },
  {
      "name": "Del",
      "code": "KC_DEL",
      "keys": "delete"
  },
  {
      "name": "Home",
      "code": "KC_HOME",
      "keys": "home"
  },
  {
      "name": "End",
      "code": "KC_END",
      "keys": "end"
  },
  {
      "name": "Page Up",
      "code": "KC_PGUP",
      "keys": "pageup",
      "shortName": "PgUp"
  },
  {
      "name": "Page Down",
      "code": "KC_PGDN",
      "keys": "pagedown",
      "shortName": "PgDn"
  },
  {
      "name": "Num\nLock",
      "code": "KC_NLCK",
      "keys": "num",
      "shortName": "N.Lck"
  },
  {
      "name": "Caps Lock",
      "code": "KC_CAPS",
      "keys": "caps_lock",
      "width": 1750
  },
  {
      "name": "Enter",
      "code": "KC_ENT",
      "keys": "enter",
      "width": 2250
  },
  {
      "name": "1",
      "code": "KC_P1",
      "keys": "num_1",
      "title": "Numpad 1"
  },
  {
      "name": "2",
      "code": "KC_P2",
      "keys": "num_2",
      "title": "Numpad 2"
  },
  {
      "name": "3",
      "code": "KC_P3",
      "keys": "num_3",
      "title": "Numpad 3"
  },
  {
      "name": "4",
      "code": "KC_P4",
      "keys": "num_4",
      "title": "Numpad 4"
  },
  {
      "name": "5",
      "code": "KC_P5",
      "keys": "num_5",
      "title": "Numpad 5"
  },
  {
      "name": "6",
      "code": "KC_P6",
      "keys": "num_6",
      "title": "Numpad 6"
  },
  {
      "name": "7",
      "code": "KC_P7",
      "keys": "num_7",
      "title": "Numpad 7"
  },
  {
      "name": "8",
      "code": "KC_P8",
      "keys": "num_8",
      "title": "Numpad 8"
  },
  {
      "name": "9",
      "code": "KC_P9",
      "keys": "num_9",
      "title": "Numpad 9"
  },
  {
      "name": "0",
      "code": "KC_P0",
      "width": 2000,
      "keys": "num_0",
      "title": "Numpad 0"
  },
  {
      "name": "÷",
      "code": "KC_PSLS",
      "keys": "num_divide",
      "title": "Numpad ÷"
  },
  {
      "name": "×",
      "code": "KC_PAST",
      "keys": "num_multiply",
      "title": "Numpad ×"
  },
  {
      "name": "-",
      "code": "KC_PMNS",
      "keys": "num_subtract",
      "title": "Numpad -"
  },
  {
      "name": "+",
      "code": "KC_PPLS",
      "keys": "num_add",
      "title": "Numpad +"
  },
  {
      "name": ".",
      "code": "KC_PDOT",
      "keys": "num_decimal",
      "title": "Numpad ."
  },
  {
      "name": "Num\nEnter",
      "code": "KC_PENT",
      "shortName": "N.Ent",
      "title": "Numpad Enter"
  },
  {
      "name": "Left Shift",
      "code": "KC_LSFT",
      "keys": "shift",
      "width": 2250,
      "shortName": "LShft"
  },
  {
      "name": "Right Shift",
      "code": "KC_RSFT",
      "width": 2750,
      "shortName": "RShft"
  },
  {
      "name": "Left Ctrl",
      "code": "KC_LCTL",
      "keys": "ctrl",
      "width": 1250
  },
  {
      "name": "Right Ctrl",
      "code": "KC_RCTL",
      "width": 1250,
      "shortName": "RCtl"
  },
  {
      "name": "Left Win",
      "code": "KC_LGUI",
      "keys": "cmd",
      "width": 1250,
      "shortName": "LWin"
  },
  {
      "name": "Right Win",
      "code": "KC_RGUI",
      "width": 1250,
      "shortName": "RWin"
  },
  {
      "name": "Left Alt",
      "code": "KC_LALT",
      "keys": "alt",
      "width": 1250,
      "shortName": "LAlt"
  },
  {
      "name": "Right Alt",
      "code": "KC_RALT",
      "width": 1250,
      "shortName": "RAlt"
  },
  {
      "name": "Space",
      "code": "KC_SPC",
      "keys": "space",
      "width": 6250
  },
  {
      "name": "Menu",
      "code": "KC_APP",
      "width": 1250,
      "shortName": "RApp"
  },
  {
      "name": "Left",
      "code": "KC_LEFT",
      "keys": "left",
      "shortName": "←"
  },
  {
      "name": "Down",
      "code": "KC_DOWN",
      "keys": "down",
      "shortName": "↓"
  },
  {
      "name": "Up",
      "code": "KC_UP",
      "keys": "up",
      "shortName": "↑"
  },
  {
      "name": "Right",
      "code": "KC_RGHT",
      "keys": "right",
      "shortName": "→"
  },
  {
      "name": "Bright -",
      "code": "BR_DEC",
      "title": "Brightness -",
      "shortName": "BR -"
  },
  {
      "name": "Bright +",
      "code": "BR_INC",
      "title": "Brightness +",
      "shortName": "BR +"
  },
  {
      "name": "Effect -",
      "code": "EF_DEC",
      "title": "Effect -",
      "shortName": "EF -"
  },
  {
      "name": "Effect +",
      "code": "EF_INC",
      "title": "Effect +",
      "shortName": "EF +"
  },
  {
      "name": "Effect Speed -",
      "code": "ES_DEC",
      "title": "Effect Speed -",
      "shortName": "ES -"
  },
  {
      "name": "Effect Speed +",
      "code": "ES_INC",
      "title": "Effect Speed +",
      "shortName": "ES +"
  },
  {
      "name": "Color1 Hue -",
      "code": "H1_DEC",
      "title": "Color1 Hue -",
      "shortName": "H1 -"
  },
  {
      "name": "Color1 Hue +",
      "code": "H1_INC",
      "title": "Color1 Hue +",
      "shortName": "H1 +"
  },
  {
      "name": "Color2 Hue -",
      "code": "H2_DEC",
      "title": "Color2 Hue -",
      "shortName": "H2 -"
  },
  {
      "name": "Color2 Hue +",
      "code": "H2_INC",
      "title": "Color2 Hue +",
      "shortName": "H2 +"
  },
  {
      "name": "Color1 Sat -",
      "code": "S1_DEC",
      "title": "Color1 Sat -",
      "shortName": "S1 -"
  },
  {
      "name": "Color1 Sat +",
      "code": "S1_INC",
      "title": "Color1 Sat +",
      "shortName": "S1 +"
  },
  {
      "name": "Color2 Sat -",
      "code": "S2_DEC",
      "title": "Color2 Sat -",
      "shortName": "S2 -"
  },
  {
      "name": "Color2 Sat +",
      "code": "S2_INC",
      "title": "Color2 Sat +",
      "shortName": "S2 +"
  },
  {
      "name": "Vol -",
      "code": "KC_VOLD",
      "title": "Volume Down"
  },
  {
      "name": "Vol +",
      "code": "KC_VOLU",
      "title": "Volume Up"
  },
  {
      "name": "Mute",
      "code": "KC_MUTE",
      "title": "Mute Audio"
  },
  {
      "name": "Play",
      "code": "KC_MPLY",
      "title": "Play/Pause"
  },
  {
      "name": "Media Stop",
      "code": "KC_MSTP",
      "title": "Media Stop"
  },
  {
      "name": "Previous",
      "code": "KC_MPRV",
      "title": "Media Previous"
  },
  {
      "name": "Next",
      "code": "KC_MNXT",
      "title": "Media Next"
  },
  {
      "name": "Rewind",
      "code": "KC_MRWD",
      "title": "Rewind"
  },
  {
      "name": "Fast Forward",
      "code": "KC_MFFD",
      "title": "Fast Forward"
  },
  {
      "name": "Select",
      "code": "KC_MSEL",
      "title": "Media Select"
  },
  {
      "name": "Eject",
      "code": "KC_EJCT",
      "title": "Media Eject"
  },
  {
      "name": "M0",
      "title": "Macro 0",
      "code": "MACRO(0)"
  },
  {
      "name": "M1",
      "title": "Macro 1",
      "code": "MACRO(1)"
  },
  {
      "name": "M2",
      "title": "Macro 2",
      "code": "MACRO(2)"
  },
  {
      "name": "M3",
      "title": "Macro 3",
      "code": "MACRO(3)"
  },
  {
      "name": "M4",
      "title": "Macro 4",
      "code": "MACRO(4)"
  },
  {
      "name": "M5",
      "title": "Macro 5",
      "code": "MACRO(5)"
  },
  {
      "name": "M6",
      "title": "Macro 6",
      "code": "MACRO(6)"
  },
  {
      "name": "M7",
      "title": "Macro 7",
      "code": "MACRO(7)"
  },
  {
      "name": "M8",
      "title": "Macro 8",
      "code": "MACRO(8)"
  },
  {
      "name": "M9",
      "title": "Macro 9",
      "code": "MACRO(9)"
  },
  {
      "name": "M10",
      "title": "Macro 10",
      "code": "MACRO(10)"
  },
  {
      "name": "M11",
      "title": "Macro 11",
      "code": "MACRO(11)"
  },
  {
      "name": "M12",
      "title": "Macro 12",
      "code": "MACRO(12)"
  },
  {
      "name": "M13",
      "title": "Macro 13",
      "code": "MACRO(13)"
  },
  {
      "name": "M14",
      "title": "Macro 14",
      "code": "MACRO(14)"
  },
  {
      "name": "M15",
      "title": "Macro 15",
      "code": "MACRO(15)"
  },
  {
      "name": "Fn1\n(Fn3)",
      "code": "FN_MO13",
      "title": "Hold = Layer 1, Hold with Fn2 = Layer 3",
      "shortName": "Fn1(3)"
  },
  {
      "name": "Fn2\n(Fn3)",
      "code": "FN_MO23",
      "title": "Hold = Layer 2, Hold with Fn1 = Layer 3",
      "shortName": "Fn2(3)"
  },
  {
      "name": "Space Fn1",
      "code": "LT(1,KC_SPC)",
      "title": "Hold = Layer 1, Tap = Space",
      "shortName": "Spc Fn1"
  },
  {
      "name": "Space Fn2",
      "code": "LT(2,KC_SPC)",
      "title": "Hold = Layer 2, Tap = Space",
      "shortName": "Spc Fn2"
  },
  {
      "name": "Space Fn3",
      "code": "LT(3,KC_SPC)",
      "title": "Hold = Layer 3, Tap = Space",
      "shortName": "Spc Fn3"
  },
  {
      "name": "MO(0)",
      "code": "MO(0)",
      "type": "layer",
      "layer": 0,
      "title": "Momentary turn layer 0 on"
  },
  {
      "name": "MO(1)",
      "code": "MO(1)",
      "type": "layer",
      "layer": 0,
      "title": "Momentary turn layer 1 on"
  },
  {
      "name": "MO(2)",
      "code": "MO(2)",
      "type": "layer",
      "layer": 0,
      "title": "Momentary turn layer 2 on"
  },
  {
      "name": "MO(3)",
      "code": "MO(3)",
      "type": "layer",
      "layer": 0,
      "title": "Momentary turn layer 3 on"
  },
  {
      "name": "MO(4)",
      "code": "MO(4)",
      "type": "layer",
      "layer": 0,
      "title": "Momentary turn layer 4 on"
  },
  {
      "name": "MO(5)",
      "code": "MO(5)",
      "type": "layer",
      "layer": 0,
      "title": "Momentary turn layer 5 on"
  },
  {
      "name": "MO(6)",
      "code": "MO(6)",
      "type": "layer",
      "layer": 0,
      "title": "Momentary turn layer 6 on"
  },
  {
      "name": "MO(7)",
      "code": "MO(7)",
      "type": "layer",
      "layer": 0,
      "title": "Momentary turn layer 7 on"
  },
  {
      "name": "MO(8)",
      "code": "MO(8)",
      "type": "layer",
      "layer": 0,
      "title": "Momentary turn layer 8 on"
  },
  {
      "name": "MO(9)",
      "code": "MO(9)",
      "type": "layer",
      "layer": 0,
      "title": "Momentary turn layer 9 on"
  },
  {
      "name": "TG(0)",
      "code": "TG(0)",
      "type": "layer",
      "layer": 0,
      "title": "Toggle layer 0 on/off"
  },
  {
      "name": "TG(1)",
      "code": "TG(1)",
      "type": "layer",
      "layer": 0,
      "title": "Toggle layer 1 on/off"
  },
  {
      "name": "TG(2)",
      "code": "TG(2)",
      "type": "layer",
      "layer": 0,
      "title": "Toggle layer 2 on/off"
  },
  {
      "name": "TG(3)",
      "code": "TG(3)",
      "type": "layer",
      "layer": 0,
      "title": "Toggle layer 3 on/off"
  },
  {
      "name": "TG(4)",
      "code": "TG(4)",
      "type": "layer",
      "layer": 0,
      "title": "Toggle layer 4 on/off"
  },
  {
      "name": "TG(5)",
      "code": "TG(5)",
      "type": "layer",
      "layer": 0,
      "title": "Toggle layer 5 on/off"
  },
  {
      "name": "TG(6)",
      "code": "TG(6)",
      "type": "layer",
      "layer": 0,
      "title": "Toggle layer 6 on/off"
  },
  {
      "name": "TG(7)",
      "code": "TG(7)",
      "type": "layer",
      "layer": 0,
      "title": "Toggle layer 7 on/off"
  },
  {
      "name": "TG(8)",
      "code": "TG(8)",
      "type": "layer",
      "layer": 0,
      "title": "Toggle layer 8 on/off"
  },
  {
      "name": "TG(9)",
      "code": "TG(9)",
      "type": "layer",
      "layer": 0,
      "title": "Toggle layer 9 on/off"
  },
  {
      "name": "TT(0)",
      "code": "TT(0)",
      "type": "layer",
      "layer": 0,
      "title": "Normally acts like MO unless it's tapped multple times which toggles layer 0 on"
  },
  {
      "name": "TT(1)",
      "code": "TT(1)",
      "type": "layer",
      "layer": 0,
      "title": "Normally acts like MO unless it's tapped multple times which toggles layer 1 on"
  },
  {
      "name": "TT(2)",
      "code": "TT(2)",
      "type": "layer",
      "layer": 0,
      "title": "Normally acts like MO unless it's tapped multple times which toggles layer 2 on"
  },
  {
      "name": "TT(3)",
      "code": "TT(3)",
      "type": "layer",
      "layer": 0,
      "title": "Normally acts like MO unless it's tapped multple times which toggles layer 3 on"
  },
  {
      "name": "TT(4)",
      "code": "TT(4)",
      "type": "layer",
      "layer": 0,
      "title": "Normally acts like MO unless it's tapped multple times which toggles layer 4 on"
  },
  {
      "name": "TT(5)",
      "code": "TT(5)",
      "type": "layer",
      "layer": 0,
      "title": "Normally acts like MO unless it's tapped multple times which toggles layer 5 on"
  },
  {
      "name": "TT(6)",
      "code": "TT(6)",
      "type": "layer",
      "layer": 0,
      "title": "Normally acts like MO unless it's tapped multple times which toggles layer 6 on"
  },
  {
      "name": "TT(7)",
      "code": "TT(7)",
      "type": "layer",
      "layer": 0,
      "title": "Normally acts like MO unless it's tapped multple times which toggles layer 7 on"
  },
  {
      "name": "TT(8)",
      "code": "TT(8)",
      "type": "layer",
      "layer": 0,
      "title": "Normally acts like MO unless it's tapped multple times which toggles layer 8 on"
  },
  {
      "name": "TT(9)",
      "code": "TT(9)",
      "type": "layer",
      "layer": 0,
      "title": "Normally acts like MO unless it's tapped multple times which toggles layer 9 on"
  },
  {
      "name": "OSL(0)",
      "code": "OSL(0)",
      "type": "layer",
      "layer": 0,
      "title": "Switch to layer 0 for one keypress"
  },
  {
      "name": "OSL(1)",
      "code": "OSL(1)",
      "type": "layer",
      "layer": 0,
      "title": "Switch to layer 1 for one keypress"
  },
  {
      "name": "OSL(2)",
      "code": "OSL(2)",
      "type": "layer",
      "layer": 0,
      "title": "Switch to layer 2 for one keypress"
  },
  {
      "name": "OSL(3)",
      "code": "OSL(3)",
      "type": "layer",
      "layer": 0,
      "title": "Switch to layer 3 for one keypress"
  },
  {
      "name": "OSL(4)",
      "code": "OSL(4)",
      "type": "layer",
      "layer": 0,
      "title": "Switch to layer 4 for one keypress"
  },
  {
      "name": "OSL(5)",
      "code": "OSL(5)",
      "type": "layer",
      "layer": 0,
      "title": "Switch to layer 5 for one keypress"
  },
  {
      "name": "OSL(6)",
      "code": "OSL(6)",
      "type": "layer",
      "layer": 0,
      "title": "Switch to layer 6 for one keypress"
  },
  {
      "name": "OSL(7)",
      "code": "OSL(7)",
      "type": "layer",
      "layer": 0,
      "title": "Switch to layer 7 for one keypress"
  },
  {
      "name": "OSL(8)",
      "code": "OSL(8)",
      "type": "layer",
      "layer": 0,
      "title": "Switch to layer 8 for one keypress"
  },
  {
      "name": "OSL(9)",
      "code": "OSL(9)",
      "type": "layer",
      "layer": 0,
      "title": "Switch to layer 9 for one keypress"
  },
  {
      "name": "TO(0)",
      "code": "TO(0)",
      "type": "layer",
      "layer": 0,
      "title": "Turn on layer 0 when pressed"
  },
  {
      "name": "TO(1)",
      "code": "TO(1)",
      "type": "layer",
      "layer": 0,
      "title": "Turn on layer 1 when pressed"
  },
  {
      "name": "TO(2)",
      "code": "TO(2)",
      "type": "layer",
      "layer": 0,
      "title": "Turn on layer 2 when pressed"
  },
  {
      "name": "TO(3)",
      "code": "TO(3)",
      "type": "layer",
      "layer": 0,
      "title": "Turn on layer 3 when pressed"
  },
  {
      "name": "TO(4)",
      "code": "TO(4)",
      "type": "layer",
      "layer": 0,
      "title": "Turn on layer 4 when pressed"
  },
  {
      "name": "TO(5)",
      "code": "TO(5)",
      "type": "layer",
      "layer": 0,
      "title": "Turn on layer 5 when pressed"
  },
  {
      "name": "TO(6)",
      "code": "TO(6)",
      "type": "layer",
      "layer": 0,
      "title": "Turn on layer 6 when pressed"
  },
  {
      "name": "TO(7)",
      "code": "TO(7)",
      "type": "layer",
      "layer": 0,
      "title": "Turn on layer 7 when pressed"
  },
  {
      "name": "TO(8)",
      "code": "TO(8)",
      "type": "layer",
      "layer": 0,
      "title": "Turn on layer 8 when pressed"
  },
  {
      "name": "TO(9)",
      "code": "TO(9)",
      "type": "layer",
      "layer": 0,
      "title": "Turn on layer 9 when pressed"
  },
  {
      "name": "DF(0)",
      "code": "DF(0)",
      "type": "layer",
      "layer": 0,
      "title": "Sets the default layer 0"
  },
  {
      "name": "DF(1)",
      "code": "DF(1)",
      "type": "layer",
      "layer": 0,
      "title": "Sets the default layer 1"
  },
  {
      "name": "DF(2)",
      "code": "DF(2)",
      "type": "layer",
      "layer": 0,
      "title": "Sets the default layer 2"
  },
  {
      "name": "DF(3)",
      "code": "DF(3)",
      "type": "layer",
      "layer": 0,
      "title": "Sets the default layer 3"
  },
  {
      "name": "DF(4)",
      "code": "DF(4)",
      "type": "layer",
      "layer": 0,
      "title": "Sets the default layer 4"
  },
  {
      "name": "DF(5)",
      "code": "DF(5)",
      "type": "layer",
      "layer": 0,
      "title": "Sets the default layer 5"
  },
  {
      "name": "DF(6)",
      "code": "DF(6)",
      "type": "layer",
      "layer": 0,
      "title": "Sets the default layer 6"
  },
  {
      "name": "DF(7)",
      "code": "DF(7)",
      "type": "layer",
      "layer": 0,
      "title": "Sets the default layer 7"
  },
  {
      "name": "DF(8)",
      "code": "DF(8)",
      "type": "layer",
      "layer": 0,
      "title": "Sets the default layer 8"
  },
  {
      "name": "DF(9)",
      "code": "DF(9)",
      "type": "layer",
      "layer": 0,
      "title": "Sets the default layer 9"
  },
  {
      "name": "~",
      "code": "S(KC_GRV)",
      "keys": "`",
      "title": "Shift + `"
  },
  {
      "name": "!",
      "code": "S(KC_1)",
      "keys": "!",
      "title": "Shift + 1"
  },
  {
      "name": "@",
      "code": "S(KC_2)",
      "keys": "@",
      "title": "Shift + 2"
  },
  {
      "name": "#",
      "code": "S(KC_3)",
      "keys": "#",
      "title": "Shift + 3"
  },
  {
      "name": "$",
      "code": "S(KC_4)",
      "keys": "$",
      "title": "Shift + 4"
  },
  {
      "name": "%",
      "code": "S(KC_5)",
      "keys": "%",
      "title": "Shift + 5"
  },
  {
      "name": "^",
      "code": "S(KC_6)",
      "keys": "^",
      "title": "Shift + 6"
  },
  {
      "name": "&",
      "code": "S(KC_7)",
      "keys": "&",
      "title": "Shift + 7"
  },
  {
      "name": "*",
      "code": "S(KC_8)",
      "keys": "*",
      "title": "Shift + 8"
  },
  {
      "name": "(",
      "code": "S(KC_9)",
      "keys": "(",
      "title": "Shift + 9"
  },
  {
      "name": ")",
      "code": "S(KC_0)",
      "keys": ")",
      "title": "Shift + 0"
  },
  {
      "name": "_",
      "code": "S(KC_MINS)",
      "keys": "_",
      "title": "Shift + -"
  },
  {
      "name": "+",
      "code": "S(KC_EQL)",
      "keys": "+",
      "title": "Shift + ="
  },
  {
      "name": "{",
      "code": "S(KC_LBRC)",
      "keys": "{",
      "title": "Shift + ["
  },
  {
      "name": "}",
      "code": "S(KC_RBRC)",
      "keys": "}",
      "title": "Shift + ]"
  },
  {
      "name": "|",
      "code": "S(KC_BSLS)",
      "keys": "|",
      "title": "Shift + \\"
  },
  {
      "name": ":",
      "code": "S(KC_SCLN)",
      "keys": ":",
      "title": "Shift + /"
  },
  {
      "name": "\"",
      "code": "S(KC_QUOT)",
      "keys": "\"",
      "title": "Shift + '"
  },
  {
      "name": "<",
      "code": "S(KC_COMM)",
      "keys": "<",
      "title": "Shift + ,"
  },
  {
      "name": ">",
      "code": "S(KC_DOT)",
      "keys": ">",
      "title": "Shift + ."
  },
  {
      "name": "?",
      "code": "S(KC_SLSH)",
      "keys": "?",
      "title": "Shift + /"
  },
  {
      "name": "NUHS",
      "code": "KC_NUHS",
      "title": "Non-US # and ~"
  },
  {
      "name": "NUBS",
      "code": "KC_NUBS",
      "title": "Non-US \\ and |"
  },
  {
      "name": "Ro",
      "code": "KC_RO",
      "title": "JIS \\ and |"
  },
  {
      "name": "¥",
      "code": "KC_JYEN",
      "title": "JPN Yen"
  },
  {
      "name": "無変換",
      "code": "KC_MHEN",
      "title": "JIS Muhenkan"
  },
  {
      "name": "漢字",
      "code": "KC_HANJ",
      "title": "Hanja"
  },
  {
      "name": "한영",
      "code": "KC_HAEN",
      "title": "HanYeong"
  },
  {
      "name": "変換",
      "code": "KC_HENK",
      "title": "JIS Henkan"
  },
  {
      "name": "かな",
      "code": "KC_KANA",
      "title": "JIS Katakana/Hiragana"
  },
  {
      "name": "Esc `",
      "code": "KC_GESC",
      "title": "Esc normally, but ` when Shift or Win is pressed"
  },
  {
      "name": "LS (",
      "code": "KC_LSPO",
      "title": "Left Shift when held, ( when tapped"
  },
  {
      "name": "RS )",
      "code": "KC_RSPC",
      "title": "Right Shift when held, ) when tapped"
  },
  {
      "name": "LC (",
      "code": "KC_LCPO",
      "title": "Left Control when held, ( when tapped"
  },
  {
      "name": "RC )",
      "code": "KC_RCPC",
      "title": "Right Control when held, ) when tapped"
  },
  {
      "name": "LA (",
      "code": "KC_LAPO",
      "title": "Left Alt when held, ( when tapped"
  },
  {
      "name": "RA )",
      "code": "KC_RAPC",
      "title": "Right Alt when held, ) when tapped"
  },
  {
      "name": "SftEnt",
      "code": "KC_SFTENT",
      "title": "Right Shift when held, Enter when tapped"
  },
  {
      "name": "Reset",
      "code": "RESET",
      "title": "Reset the keyboard"
  },
  {
      "name": "Debug",
      "code": "DEBUG",
      "title": "Toggle debug mode"
  },
  {
      "name": "Toggle NKRO",
      "code": "MAGIC_TOGGLE_NKRO",
      "shortName": "NKRO",
      "title": "Toggle NKRO"
  },
  {
      "name": "Locking Num Lock",
      "code": "KC_LNUM"
  },
  {
      "name": "Locking Caps Lock",
      "code": "KC_LCAP"
  },
  {
      "name": "Locking Scroll Lock",
      "code": "KC_LSCR"
  },
  {
      "name": "Power",
      "code": "KC_PWR"
  },
  {
      "name": "Power OSX",
      "code": "KC_POWER"
  },
  {
      "name": "Sleep",
      "code": "KC_SLEP"
  },
  {
      "name": "Wake",
      "code": "KC_WAKE"
  },
  {
      "name": "Calc",
      "code": "KC_CALC"
  },
  {
      "name": "Mail",
      "code": "KC_MAIL"
  },
  {
      "name": "Help",
      "code": "KC_HELP"
  },
  {
      "name": "Stop",
      "code": "KC_STOP"
  },
  {
      "name": "Alt Erase",
      "code": "KC_ERAS"
  },
  {
      "name": "Again",
      "code": "KC_AGAIN"
  },
  {
      "name": "Menu",
      "code": "KC_MENU"
  },
  {
      "name": "Undo",
      "code": "KC_UNDO"
  },
  {
      "name": "Select",
      "code": "KC_SELECT"
  },
  {
      "name": "Exec",
      "code": "KC_EXECUTE"
  },
  {
      "name": "Cut",
      "code": "KC_CUT"
  },
  {
      "name": "Copy",
      "code": "KC_COPY"
  },
  {
      "name": "Paste",
      "code": "KC_PASTE"
  },
  {
      "name": "Find",
      "code": "KC_FIND"
  },
  {
      "name": "My Comp",
      "code": "KC_MYCM"
  },
  {
      "name": "Home",
      "code": "KC_WWW_HOME"
  },
  {
      "name": "Back",
      "code": "KC_WWW_BACK"
  },
  {
      "name": "Forward",
      "code": "KC_WWW_FORWARD"
  },
  {
      "name": "Stop",
      "code": "KC_WWW_STOP"
  },
  {
      "name": "Refresh",
      "code": "KC_WWW_REFRESH"
  },
  {
      "name": "Favorites",
      "code": "KC_WWW_FAVORITES"
  },
  {
      "name": "Search",
      "code": "KC_WWW_SEARCH"
  },
  {
      "name": "Screen +",
      "code": "KC_BRIU",
      "shortName": "Scr +",
      "title": "Screen Brightness Up"
  },
  {
      "name": "Screen -",
      "code": "KC_BRID",
      "shortName": "Scr -",
      "title": "Screen Brightness Down"
  },
  {
      "name": "F13",
      "code": "KC_F13"
  },
  {
      "name": "F14",
      "code": "KC_F14"
  },
  {
      "name": "F15",
      "code": "KC_F15"
  },
  {
      "name": "F16",
      "code": "KC_F16"
  },
  {
      "name": "F17",
      "code": "KC_F17"
  },
  {
      "name": "F18",
      "code": "KC_F18"
  },
  {
      "name": "F19",
      "code": "KC_F19"
  },
  {
      "name": "F20",
      "code": "KC_F20"
  },
  {
      "name": "F21",
      "code": "KC_F21"
  },
  {
      "name": "F22",
      "code": "KC_F22"
  },
  {
      "name": "F23",
      "code": "KC_F23"
  },
  {
      "name": "F24",
      "code": "KC_F24"
  },
  {
      "name": "Mouse ↑",
      "code": "KC_MS_UP"
  },
  {
      "name": "Mouse ↓",
      "code": "KC_MS_DOWN"
  },
  {
      "name": "Mouse ←",
      "code": "KC_MS_LEFT"
  },
  {
      "name": "Mouse →",
      "code": "KC_MS_RIGHT"
  },
  {
      "name": "Mouse Btn1",
      "code": "KC_MS_BTN1"
  },
  {
      "name": "Mouse Btn2",
      "code": "KC_MS_BTN2"
  },
  {
      "name": "Mouse Btn3",
      "code": "KC_MS_BTN3"
  },
  {
      "name": "Mouse Btn4",
      "code": "KC_MS_BTN4"
  },
  {
      "name": "Mouse Btn5",
      "code": "KC_MS_BTN5"
  },
  {
      "name": "Mouse Btn6",
      "code": "KC_MS_BTN6"
  },
  {
      "name": "Mouse Btn7",
      "code": "KC_MS_BTN7"
  },
  {
      "name": "Mouse Btn8",
      "code": "KC_MS_BTN8"
  },
  {
      "name": "Mouse Wh ↑",
      "code": "KC_MS_WH_UP"
  },
  {
      "name": "Mouse Wh ↓",
      "code": "KC_MS_WH_DOWN"
  },
  {
      "name": "Mouse Wh ←",
      "code": "KC_MS_WH_LEFT"
  },
  {
      "name": "Mouse Wh →",
      "code": "KC_MS_WH_RIGHT"
  },
  {
      "name": "Mouse Acc0",
      "code": "KC_MS_ACCEL0"
  },
  {
      "name": "Mouse Acc1",
      "code": "KC_MS_ACCEL1"
  },
  {
      "name": "Mouse Acc2",
      "code": "KC_MS_ACCEL2"
  },
  {
      "name": "Audio On",
      "code": "AU_ON"
  },
  {
      "name": "Audio Off",
      "code": "AU_OFF"
  },
  {
      "name": "Audio Toggle",
      "code": "AU_TOG"
  },
  {
      "name": "Clicky Toggle",
      "code": "CLICKY_TOGGLE"
  },
  {
      "name": "Clicky Enable",
      "code": "CLICKY_ENABLE"
  },
  {
      "name": "Clicky Disable",
      "code": "CLICKY_DISABLE"
  },
  {
      "name": "Clicky Up",
      "code": "CLICKY_UP"
  },
  {
      "name": "Clicky Down",
      "code": "CLICKY_DOWN"
  },
  {
      "name": "Clicky Reset",
      "code": "CLICKY_RESET"
  },
  {
      "name": "Music On",
      "code": "MU_ON"
  },
  {
      "name": "Music Off",
      "code": "MU_OFF"
  },
  {
      "name": "Music Toggle",
      "code": "MU_TOG"
  },
  {
      "name": "Music Mode",
      "code": "MU_MOD"
  },
  {
      "name": "BL Toggle",
      "code": "BL_TOGG"
  },
  {
      "name": "BL On",
      "code": "BL_ON"
  },
  {
      "name": "BL Off",
      "code": "BL_OFF",
      "shortName": "BL Off"
  },
  {
      "name": "BL -",
      "code": "BL_DEC"
  },
  {
      "name": "BL +",
      "code": "BL_INC"
  },
  {
      "name": "BL Cycle",
      "code": "BL_STEP"
  },
  {
      "name": "BR Toggle",
      "code": "BL_BRTG"
  },
  {
      "name": "RGB Toggle",
      "code": "RGB_TOG"
  },
  {
      "name": "RGB Mode -",
      "code": "RGB_RMOD"
  },
  {
      "name": "RGB Mode +",
      "code": "RGB_MOD"
  },
  {
      "name": "Hue -",
      "code": "RGB_HUD"
  },
  {
      "name": "Hue +",
      "code": "RGB_HUI"
  },
  {
      "name": "Sat -",
      "code": "RGB_SAD"
  },
  {
      "name": "Sat +",
      "code": "RGB_SAI"
  },
  {
      "name": "Bright -",
      "code": "RGB_VAD"
  },
  {
      "name": "Bright +",
      "code": "RGB_VAI"
  },
  {
      "name": "Effect Speed-",
      "code": "RGB_SPD"
  },
  {
      "name": "Effect Speed+",
      "code": "RGB_SPI"
  },
  {
      "name": "RGB Mode P",
      "code": "RGB_M_P",
      "title": "Plain"
  },
  {
      "name": "RGB Mode B",
      "code": "RGB_M_B",
      "title": "Breathe"
  },
  {
      "name": "RGB Mode R",
      "code": "RGB_M_R",
      "title": "Rainbow"
  },
  {
      "name": "RGB Mode SW",
      "code": "RGB_M_SW",
      "title": "Swirl"
  },
  {
      "name": "RGB Mode SN",
      "code": "RGB_M_SN",
      "title": "Snake"
  },
  {
      "name": "RGB Mode K",
      "code": "RGB_M_K",
      "title": "Knight"
  },
  {
      "name": "RGB Mode X",
      "code": "RGB_M_X",
      "title": "Xmas"
  },
  {
      "name": "RGB Mode G",
      "code": "RGB_M_G",
      "title": "Gradient"
  },
  {
      "name": "CUSTOM(0)",
      "code": "CUSTOM(0)",
      "title": "Custom Keycode 0"
  },
  {
      "name": "CUSTOM(1)",
      "code": "CUSTOM(1)",
      "title": "Custom Keycode 1"
  },
  {
      "name": "CUSTOM(2)",
      "code": "CUSTOM(2)",
      "title": "Custom Keycode 2"
  },
  {
      "name": "CUSTOM(3)",
      "code": "CUSTOM(3)",
      "title": "Custom Keycode 3"
  },
  {
      "name": "CUSTOM(4)",
      "code": "CUSTOM(4)",
      "title": "Custom Keycode 4"
  },
  {
      "name": "CUSTOM(5)",
      "code": "CUSTOM(5)",
      "title": "Custom Keycode 5"
  },
  {
      "name": "CUSTOM(6)",
      "code": "CUSTOM(6)",
      "title": "Custom Keycode 6"
  },
  {
      "name": "CUSTOM(7)",
      "code": "CUSTOM(7)",
      "title": "Custom Keycode 7"
  },
  {
      "name": "CUSTOM(8)",
      "code": "CUSTOM(8)",
      "title": "Custom Keycode 8"
  },
  {
      "name": "CUSTOM(9)",
      "code": "CUSTOM(9)",
      "title": "Custom Keycode 9"
  },
  {
      "name": "CUSTOM(10)",
      "code": "CUSTOM(10)",
      "title": "Custom Keycode 10"
  },
  {
      "name": "CUSTOM(11)",
      "code": "CUSTOM(11)",
      "title": "Custom Keycode 11"
  },
  {
      "name": "CUSTOM(12)",
      "code": "CUSTOM(12)",
      "title": "Custom Keycode 12"
  },
  {
      "name": "CUSTOM(13)",
      "code": "CUSTOM(13)",
      "title": "Custom Keycode 13"
  },
  {
      "name": "CUSTOM(14)",
      "code": "CUSTOM(14)",
      "title": "Custom Keycode 14"
  },
  {
      "name": "CUSTOM(15)",
      "code": "CUSTOM(15)",
      "title": "Custom Keycode 15"
  }
] as Array<{
  name: string;
  code: string;
  title?: string;
  keys?: string;
  width?: number;
  shortName?: string;
}>
