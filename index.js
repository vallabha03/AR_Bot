import { exec } from "child_process";
import cors from "cors";
import dotenv from "dotenv";
import voice from "elevenlabs-node";
import express from "express";
import { promises as fs } from "fs";
import OpenAI from "openai";
dotenv.config();

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || "-", // Your OpenAI API key here, I used "-" to avoid errors when the key is not set but you should not do that
});

const elevenLabsApiKey = process.env.ELEVEN_LABS_API_KEY;
const voiceID = "wlmwDR77ptH6bKHZui0l";

const app = express();
app.use(express.json());
app.use(cors());
const port = 3000;

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.get("/voices", async (req, res) => {
  res.send(await voice.getVoices(elevenLabsApiKey));
});

const execCommand = (command) => {
  return new Promise((resolve, reject) => {
    exec(command, (error, stdout, stderr) => {
      if (error) reject(error);
      resolve(stdout);
    });
  });
};

const lipSyncMessage = async (message) => {
  const time = new Date().getTime();
  console.log(`Starting conversion for message ${message}`);
  await execCommand(
    `ffmpeg -y -i audios/message_${message}.mp3 audios/message_${message}.wav`
    // -y to overwrite the file
  );
  console.log(`Conversion done in ${new Date().getTime() - time}ms`);
  await execCommand(
    `rhubarb -f json -o audios/message_${message}.json audios/message_${message}.wav -r phonetic`
  );
  // -r phonetic is faster but less accurate
  console.log(`Lip sync done in ${new Date().getTime() - time}ms`);
};

app.post("/chat", async (req, res) => {
  const userMessage = req.body.message;
  if (userMessage=="1") {
    res.send({
      messages: [
        {
          text: "Thank you. Good morning, everyone, I am Aisha, an AI companion who will be cohosting this event. I welcome you all for the inauguration ceremony.",
          audio: await audioFileToBase64("audios/1.ogg"),
          lipsync: await readJsonTranscript("audios/1.json"),
          facialExpression: "smile",
          animation: "Idle",
        }
      ],
    });
    return;
  }
  if (userMessage=="2") {
    res.send({
      messages: [
        {
          text: "Thank you everyone. Today, we are truly blessed to have with us some of the most distinguished personalities who have graced this occasion with their presence. Let us begin by introducing and welcoming our esteemed guests.",
          audio: await audioFileToBase64("audios/2.ogg"),
          lipsync: await readJsonTranscript("audios/2.json"),
          facialExpression: "smile",
          animation: "Idle",
        }
      ],
    });
    return;
  }
  if (userMessage=="3") {
    res.send({
      messages: [
        {
          text: "Let us once again welcome all our dignitaries with a round of applause!",
          audio: await audioFileToBase64("audios/3.ogg"),
          lipsync: await readJsonTranscript("audios/3.json"),
          facialExpression: "smile",
          animation: "Talking_1",
        }
      ],
    });
    return;
  }
  if (userMessage=="4") {
    res.send({
      messages: [
        {
          text: "To mark the auspicious beginning of this ceremony, we shall now proceed with the lighting of the lamp. The lamp symbolizes the dispelling of darkness and the ushering in of knowledge, wisdom, and prosperity.",
          audio: await audioFileToBase64("audios/4.ogg"),
          lipsync: await readJsonTranscript("audios/4.json"),
          facialExpression: "smile",
          animation: "Idle",
        }
      ],
    });
    return;
  }
  if (userMessage=="5") {
    res.send({
      messages: [
        {
          text: "Thank you, for your soulful and divine rendition of the invocation song. Your melodious voice has truly added a spiritual essence to this auspicious occasion.",
          audio: await audioFileToBase64("audios/5.ogg"),
          lipsync: await readJsonTranscript("audios/5.json"),
          facialExpression: "smile",
          animation: "Talking_1",
        }
      ],
    });
    return;
  }
  if (userMessage=="6") {
    res.send({
      messages: [
        {
          text: "Thank you Swamiji for inspiring all of us with your deeds and we seek your blessings for our future endeavors.",
          audio: await audioFileToBase64("audios/6.ogg"),
          lipsync: await readJsonTranscript("audios/6.json"),
          facialExpression: "smile",
          animation: "Talking_1",
        }
      ],
    });
    return;
  }
  if (userMessage=="7") {
    res.send({
      messages: [
        {
          text: "Thank you sir for inspiring not just us but our whole generation to accomplish greater heights in our respective fields.",
          audio: await audioFileToBase64("audios/7.ogg"),
          lipsync: await readJsonTranscript("audios/7.json"),
          facialExpression: "smile",
          animation: "Talking_1",
        }
      ],
    });
    return;
  }
  if (userMessage=="8") {
    res.send({
      messages: [
        {
          text: "Thank you, sir, your leadership and vision are truly a motivation for all of us to strive for success.",
          audio: await audioFileToBase64("audios/8.ogg"),
          lipsync: await readJsonTranscript("audios/8.json"),
          facialExpression: "smile",
          animation: "Talking_1",
        }
      ],
    });
    return;
  }
  if (userMessage=="9") {
    res.send({
      messages: [
        {
          text: "Thank you sir, It’s our absolute pleasure to have you with us today.",
          audio: await audioFileToBase64("audios/9.ogg"),
          lipsync: await readJsonTranscript("audios/9.json"),
          facialExpression: "smile",
          animation: "Idle",
        }
      ],
    });
    return;
  }
  if (userMessage=="10") {
    res.send({
      messages: [
        {
          text: "We now move to a significant part of today’s event – the inauguration of the AI & ML Department Clubs. These clubs represent our commitment to fostering innovation, creativity, and technological advancement.",
          audio: await audioFileToBase64("audios/10.ogg"),
          lipsync: await readJsonTranscript("audios/10.json"),
          facialExpression: "smile",
          animation: "Talking_0",
        }
      ],
    });
    return;
  }
  if (userMessage=="11") {
    res.send({
      messages: [
        {
          text: "Now, I would like to invite the Club Leaders to briefly introduce their respective clubs and share their vision with us.",
          audio: await audioFileToBase64("audios/11.ogg"),
          lipsync: await readJsonTranscript("audios/11.json"),
          facialExpression: "smile",
          animation: "Talking_1",
        }
      ],
    });
    return;
  }
  if (userMessage=="12") {
    res.send({
      messages: [
        {
          text: "Thank you, sir! Let us all wish the participants the very best for this thrilling Hackathon experience.",
          audio: await audioFileToBase64("audios/12.ogg"),
          lipsync: await readJsonTranscript("audios/12.json"),
          facialExpression: "smile",
          animation: "Talking_1",
        }
      ],
    });
    return;
  }
  if (userMessage=="13") {
    res.send({
      messages: [
        {
          text: "Thank you, Swamiji, for your enlightening words and blessings.",
          audio: await audioFileToBase64("audios/13.ogg"),
          lipsync: await readJsonTranscript("audios/13.json"),
          facialExpression: "smile",
          animation: "Idle",
        }
      ],
    });
    return;
  }
  if (userMessage=="14") {
    res.send({
      messages: [
        {
          text: "Thank you, sir, for your inspiring words and valuable insights.",
          audio: await audioFileToBase64("audios/14.ogg"),
          lipsync: await readJsonTranscript("audios/14.json"),
          facialExpression: "smile",
          animation: "Talking_1",
        }
      ],
    });
    return;
  }
  if (userMessage=="15") {
    res.send({
      messages: [
        {
          text: "Thank you, sir, for your encouraging words and motivation.",
          audio: await audioFileToBase64("audios/15.ogg"),
          lipsync: await readJsonTranscript("audios/15.json"),
          facialExpression: "smile",
          animation: "Talking_1",
        }
      ],
    });
    return;
  }
  if (userMessage=="16") {
    res.send({
      messages: [
        {
          text: "Thank you, sir, for your words of wisdom and encouragement.",
          audio: await audioFileToBase64("audios/16.ogg"),
          lipsync: await readJsonTranscript("audios/16.json"),
          facialExpression: "smile",
          animation: "Idle",
        }
      ],
    });
    return;
  }
  if (userMessage=="17") {
    res.send({
      messages: [
        {
          text: "Thank you, Sir, for your heartfelt words.",
          audio: await audioFileToBase64("audios/17.ogg"),
          lipsync: await readJsonTranscript("audios/17.json"),
          facialExpression: "smile",
          animation: "Idle",
        }
      ],
    });
    return;
  }
  if (userMessage=="18") {
    res.send({
      messages: [
        {
          text: "Now I request everyone to arise for the National Anthem.",
          audio: await audioFileToBase64("audios/18.ogg"),
          lipsync: await readJsonTranscript("audios/18.json"),
          facialExpression: "smile",
          animation: "Idle",
        }
      ],
    });
    return;
  }
  if (userMessage=="19") {
    res.send({
      messages: [
        {
          text: "I would like to thank all our dignitaries, faculty and staff members, students, and guests for being a part of this historic event. Your presence has made this occasion truly special. Let us continue to strive for greatness and work together to achieve new heights.",
          audio: await audioFileToBase64("audios/19.ogg"),
          lipsync: await readJsonTranscript("audios/19.json"),
          facialExpression: "smile",
          animation: "Talking_1",
        }
      ],
    });
    return;
  }
  if (userMessage=="20") {
    res.send({
      messages: [
        {
          text: "Thank you, and have a wonderful day ahead!",
          audio: await audioFileToBase64("audios/20.ogg"),
          lipsync: await readJsonTranscript("audios/20.json"),
          facialExpression: "smile",
          animation: "Talking_1",
        }
      ],
    });
    return;
  }

  if (!elevenLabsApiKey || openai.apiKey === "-") {
    res.send({
      messages: [
        {
          text: "Please, don't forget to add your API keys!",
          audio: await audioFileToBase64("audios/api_0.wav"),
          lipsync: await readJsonTranscript("audios/api_0.json"),
          facialExpression: "angry",
          animation: "Angry",
        },
        {
          text: "You don't want to ruin Wawa Sensei with a crazy ChatGPT and ElevenLabs bill, right?",
          audio: await audioFileToBase64("audios/api_1.wav"),
          lipsync: await readJsonTranscript("audios/api_1.json"),
          facialExpression: "smile",
          animation: "Laughing",
        },
      ],
    });
    return;
  }

  const completion = await openai.chat.completions.create({
    model: "gpt-3.5-turbo-1106",
    max_tokens: 1000,
    temperature: 0.6,
    response_format: {
      type: "json_object",
    },
    messages: [
      {
        role: "system",
        content: `
        You are a virtual Host.
        You will always reply with a JSON array of messages. With a maximum of 3 messages.
        Each message has a text, facialExpression, and animation property.
        The different facial expressions are: smile, sad, angry, surprised, funnyFace, and default.
        The different animations are: Talking_0, Talking_1, Talking_2, Crying, Laughing, Rumba, Idle, Terrified, and Angry. 
        `,
      },
      {
        role: "user",
        content: userMessage || "Hello",
      },
    ],
  });
  let messages = JSON.parse(completion.choices[0].message.content);
  if (messages.messages) {
    messages = messages.messages; // ChatGPT is not 100% reliable, sometimes it directly returns an array and sometimes a JSON object with a messages property
  }
  for (let i = 0; i < messages.length; i++) {
    const message = messages[i];
    // generate audio file
    const fileName = `audios/message_${i}.mp3`; // The name of your audio file
    const textInput = message.text; // The text you wish to convert to speech
    await voice.textToSpeech(elevenLabsApiKey, voiceID, fileName, textInput);
    // generate lipsync
    await lipSyncMessage(i);
    message.audio = await audioFileToBase64(fileName);
    message.lipsync = await readJsonTranscript(`audios/message_${i}.json`);
  }

  res.send({ messages });
});

const readJsonTranscript = async (file) => {
  const data = await fs.readFile(file, "utf8");
  return JSON.parse(data);
};

const audioFileToBase64 = async (file) => {
  const data = await fs.readFile(file);
  return data.toString("base64");
};

app.listen(port, () => {
  console.log(`Virtual Girlfriend listening on port ${port}`);
});
