import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { pushLightEffectToDevice } from '../device-push';
import type { LightEffectPayload } from '../types';

type SentPacket = {
  cmd: number;
  frameIndex: number;
  packIndex: number;
  lightness: number;
  timeInterval: number;
  data: string;
};

const createPayload = (): LightEffectPayload => ({
  speed: 90,
  brightness: 200,
  frames: [Array.from({ length: 230 }, (_, index) => index % 2 === 0 ? 'FF0000' : '00FF00')],
  frames_axial: [Array.from({ length: 89 }, (_, index) => index % 2 === 0 ? '0000FF' : 'FFFFFF')],
});

const getUniqueCommands = (sent: SentPacket[]) => Array.from(new Set(sent.map((packet) => packet.cmd)));

describe('pushLightEffectToDevice', () => {
  it('sends selected matrix and axial channels and marks final packet with 255', async () => {
    const sent: SentPacket[] = [];
    const api = {
      setRGB: async (
        cmd: number,
        frameIndex: number,
        packIndex: number,
        lightness: number,
        timeInterval: number,
        data: string,
      ) => {
        sent.push({ cmd, frameIndex, packIndex, lightness, timeInterval, data });
        return 1;
      },
    };

    const progress: number[] = [];
    await pushLightEffectToDevice({
      api,
      payload: createPayload(),
      startChannel: 1,
      onProgress: (value) => progress.push(value),
    });

    assert.ok(sent.some((packet) => packet.cmd === 1));
    assert.ok(sent.some((packet) => packet.cmd === 4));
    assert.equal(sent.at(-1)?.packIndex, 255);
    assert.equal(sent[0].lightness, 200);
    assert.equal(sent[0].timeInterval, 90);
    assert.equal(progress.at(-1), 100);
  });

  it('continues from axial to matrix to side channels for startChannel 2', async () => {
    const sent: SentPacket[] = [];
    const api = {
      setRGB: async (
        cmd: number,
        frameIndex: number,
        packIndex: number,
        lightness: number,
        timeInterval: number,
        data: string,
      ) => {
        sent.push({ cmd, frameIndex, packIndex, lightness, timeInterval, data });
        return 1;
      },
    };

    await pushLightEffectToDevice({
      api,
      payload: createPayload(),
      startChannel: 2,
    });

    assert.deepEqual(getUniqueCommands(sent), [2, 5, 8]);
    assert.equal(sent.at(-1)?.packIndex, 255);
  });

  it('continues from axial to matrix to side channels for startChannel 3', async () => {
    const sent: SentPacket[] = [];
    const api = {
      setRGB: async (
        cmd: number,
        frameIndex: number,
        packIndex: number,
        lightness: number,
        timeInterval: number,
        data: string,
      ) => {
        sent.push({ cmd, frameIndex, packIndex, lightness, timeInterval, data });
        return 1;
      },
    };

    await pushLightEffectToDevice({
      api,
      payload: createPayload(),
      startChannel: 3,
    });

    assert.deepEqual(getUniqueCommands(sent), [3, 6, 9]);
    assert.equal(sent.at(-1)?.packIndex, 255);
  });
});
