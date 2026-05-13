import dotenv from 'dotenv';
import express from 'express';
import compression from 'compression';
import helmet from 'helmet';
import cors from 'cors';
import textToSpeech from '@google-cloud/text-to-speech';
import * as protos from '@google-cloud/text-to-speech/build/protos/protos';
import fs from 'fs';
import util from 'util';

dotenv.config();

const app = express();

app.use(helmet());

app.use(compression());

app.use(cors());

app.use(express.json())

app.post('/api/text-speech', async (req, res) => {
  try {
    // Creates a client
    const outFile = `output.mp3`;
    const client = new textToSpeech.TextToSpeechClient();

    // Constructs the request
    const request: protos.google.cloud.texttospeech.v1.ISynthesizeSpeechRequest =
      {
        // Select the text to synthesize
        input: { ssml: req.body.ssmlText ?? '' },
        // Select the language and SSML Voice Gender (optional)
        voice: { languageCode: 'en-US', ssmlGender: 'MALE' },
        // Select the type of audio encoding
        audioConfig: { audioEncoding: 'MP3' },
      };

    // Performs the Text-to-Speech request
    const [response] = await client.synthesizeSpeech(request);
    // Write the binary audio content to a local file
    const writeFile = util.promisify(fs.writeFile);
    await writeFile(outFile, response.audioContent as string, 'binary');
    console.log('Audio content written to file ' + outFile);
  } catch (error: any) {
    console.log(error);
    res.json({
      status: false,
      message: error.message ?? 'An unexpected error occured',
    });
  }
});

export default app;


// async function ssmlToAudio(ssmlText, outFile) {
//     // Creates a client
//     const client = new textToSpeech.TextToSpeechClient();

//     // Constructs the request
//     const request = {
//       // Select the text to synthesize
//       input: {ssml: ssmlText},
//       // Select the language and SSML Voice Gender (optional)
//       voice: {languageCode: 'en-US', ssmlGender: 'MALE'},
//       // Select the type of audio encoding
//       audioConfig: {audioEncoding: 'MP3'},
//     };

//     // Performs the Text-to-Speech request
//     const [response] = await client.synthesizeSpeech(request);
//     // Write the binary audio content to a local file
//     const writeFile = util.promisify(fs.writeFile);
//     await writeFile(outFile, response.audioContent, 'binary');
//     console.log('Audio content written to file ' + outFile);
//   }
//   // [END tts_ssml_address_audio]

//   // [START tts_ssml_address_ssml]
//   /**
//    * Generates SSML text from plaintext.
//    *
//    * Given an input filename, this function converts the contents of the input text file
//    * into a String of tagged SSML text. This function formats the SSML String so that,
//    * when synthesized, the synthetic audio will pause for two seconds between each line
//    * of the text file. This function also handles special text characters which might
//    * interfere with SSML commands.
//    *
//    * ARGS
//    * inputfile: String name of plaintext file
//    * RETURNS
//    * a String of SSML text based on plaintext input
//    *
//    */
//   function textToSsml(inputFile) {
//     let rawLines = '';
//     // Read input file
//     try {
//       rawLines = fs.readFileSync(inputFile, 'utf8');
//     } catch (e) {
//       console.log('Error:', e.stack);
//       return;
//     }

//     // Replace special characters with HTML Ampersand Character Codes
//     // These codes prevent the API from confusing text with SSML tags
//     // For example, '<' --> '&lt;' and '&' --> '&amp;'
//     let escapedLines = rawLines;
//     escapedLines = escapedLines.replace(/&/g, '&amp;');
//     escapedLines = escapedLines.replace(/"/g, '&quot;');
//     escapedLines = escapedLines.replace(/</g, '&lt;');
//     escapedLines = escapedLines.replace(/>/g, '&gt;');

//     // Convert plaintext to SSML
//     // Tag SSML so that there is a 2 second pause between each address
//     const expandedNewline = escapedLines.replace(/\n/g, '\n<break time="2s"/>');
//     const ssml = '<speak>' + expandedNewline + '</speak>';

//     // Return the concatenated String of SSML
//     return ssml;
//   }
//   // [END tts_ssml_address_ssml]
//   const ssml = textToSsml(inFile);
//   ssmlToAudio(ssml, outFile);
//   // [END tts_ssml_address_test]