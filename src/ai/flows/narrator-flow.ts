'use server';
/**
 * @fileOverview A text-to-speech AI flow for narrating stories.
 *
 * - narrateStory - Converts a given text string into speech audio.
 * - NarrateStoryOutput - The return type for the narrateStory function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import wav from 'wav';

const NarrateStoryOutputSchema = z.object({
  audio: z
    .string()
    .describe(
      "The generated audio as a Base64-encoded WAV data URI. Expected format: 'data:audio/wav;base64,<encoded_data>'."
    ),
});
export type NarrateStoryOutput = z.infer<typeof NarrateStoryOutputSchema>;

export async function narrateStory(
  text: string
): Promise<NarrateStoryOutput> {
  return narrateStoryFlow(text);
}

async function toWav(
  pcmData: Buffer,
  channels = 1,
  rate = 24000,
  sampleWidth = 2
): Promise<string> {
  return new Promise((resolve, reject) => {
    const writer = new wav.Writer({
      channels,
      sampleRate: rate,
      bitDepth: sampleWidth * 8,
    });

    const bufs: any[] = [];
    writer.on('error', reject);
    writer.on('data', function (d) {
      bufs.push(d);
    });
    writer.on('end', function () {
      resolve(Buffer.concat(bufs).toString('base64'));
    });

    writer.write(pcmData);
    writer.end();
  });
}

const narrateStoryFlow = ai.defineFlow(
  {
    name: 'narrateStoryFlow',
    inputSchema: z.string(),
    outputSchema: NarrateStoryOutputSchema,
  },
  async (text) => {
    const { media } = await ai.generate({
      model: 'googleai/gemini-2.5-flash-preview-tts',
      config: {
        responseModalities: ['AUDIO'],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: 'Algenib' },
          },
        },
      },
      prompt: text,
    });

    if (!media) {
      throw new Error('No audio was generated.');
    }

    const audioBuffer = Buffer.from(
      media.url.substring(media.url.indexOf(',') + 1),
      'base64'
    );

    const wavBase64 = await toWav(audioBuffer);

    return {
      audio: `data:audio/wav;base64,${wavBase64}`,
    };
  }
);
