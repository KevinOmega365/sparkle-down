I'd approach this as a **progressive learning project**, with each project taking perhaps 30–90 minutes.

The idea is that every project produces something that actually works. You learn one technology at a time, experiment with it, and only combine components once you understand what they do.

I'd divide it into five phases, starting with simple Python experiments and gradually building towards a complete voice assistant.

# **Local voice assistant – project roadmap**

# **The end goal**

**You speak**

Natural spoken conversation

**Local AI understands**

Processes your question and conversation history

**Local AI responds**

Generates and speaks a response

100% local operation

## **Phase 1 – Getting to know the individual technologies**

The first projects are deliberately small. No AI integration yet.

### **Project 1: Python audio player**



Beginner

&#x20;30 minutes



**Goal:** Play an existing WAV audio file through your laptop speakers.

Learn:

- Installing and using Python audio libraries.
- Opening an audio file.
- Playing audio.
- Controlling playback.

Suggested library: `sounddevice` and `soundfile`.

**Finished when:** You can run a Python script and hear a sound.

### **Project 2: Record your voice**



Beginner

&#x20;30–45 minutes



**Goal:** Record your voice using your laptop microphone.

Learn:

- Accessing the microphone.
- Recording audio samples.
- Choosing a sample rate.
- Saving audio to a WAV file.

Suggested library: `sounddevice`.

**Finished when:** You can record yourself speaking and play the recording back.

### **Project 3: Text to speech**



Beginner

&#x20;30–60 minutes



**Goal:** Make your computer speak a sentence.

Learn:

- What text-to-speech actually does.
- Installing Piper.
- Downloading a voice model.
- Generating speech from text.
- Playing the generated audio.

Suggested technology: `Piper`.

**Finished when:** You can enter a sentence into Python and hear your computer say it.

### **Project 4: Speech to text**



Beginner

&#x20;45–60 minutes



**Goal:** Convert a recorded voice into written text.

Learn:

- What speech recognition does.
- Loading an offline recognition model.
- Passing audio to the recognizer.
- Handling the resulting text.

Suggested technology: `Vosk`.

**Finished when:** You can say "What is the weather like today?" and see those words printed in the terminal.

## **Phase 2 – Exploring local language models**

Now we introduce the AI component, independently of the audio system.

### **Project 5: Your first local LLM**



Intermediate

&#x20;45–60 minutes



**Goal:** Run a small language model on your laptop.

Learn:

- What an LLM is.
- What model files contain.
- Quantization and why it matters.
- Running a model without internet access.

Suggested technology: `llama.cpp`.

**Finished when:** You can type a question into a terminal and receive an answer from a locally running model.

### **Project 6: Talk to the LLM using Python**



Intermediate

&#x20;45–60 minutes



**Goal:** Send questions to the LLM from a Python program.

Learn:

- Connecting Python to a local model.
- Sending prompts.
- Receiving responses.
- Handling errors.

**Finished when:** You can run:

```
response = ask_llm("Tell me a joke")print(response)
```

And receive an answer.

### **Project 7: Give the LLM a memory**



Intermediate

&#x20;45–60 minutes



**Goal:** Make the LLM remember the conversation.

Learn:

- Conversation history.
- System prompts.
- User and assistant messages.
- Context windows.

**Finished when:** You can ask the LLM your name, tell it your name, and then ask it to remember what you told it.

## **Phase 3 – Making the components work together**

Now we start combining things, but only two components at a time.

### **Project 8: Make Python speak your words**



Intermediate

&#x20;30–45 minutes



**Goal:** Connect Python text input to Piper.

The program asks you to type something, then speaks it aloud.

```
You type a sentence
       ↓
Python
       ↓
Piper
       ↓
Speakers
```

**Finished when:** You can type anything and hear it spoken.

### **Project 9: Make Python understand your voice**



Intermediate

&#x20;45–60 minutes



**Goal:** Connect your microphone to Vosk.

```
Microphone
    ↓
Vosk
    ↓
Recognised text
    ↓
Terminal
```

**Finished when:** You can speak a sentence and see the recognised words appear in Python.

### **Project 10: A simple voice-controlled program**



Intermediate

&#x20;45–60 minutes



**Goal:** Combine speech recognition and speech synthesis, without an LLM.

For example:

- You say: "Hello computer."
- Python recognises your words.
- Python selects a predefined response.
- Piper speaks: "Hello! How are you?"

**Finished when:** You can have a very simple spoken interaction with your computer.

### **Project 11: Let the LLM answer your voice**



Intermediate

&#x20;60–90 minutes



**Goal:** Connect Vosk, your local LLM and Piper.

```
Speak
  ↓
Vosk
  ↓
Python
  ↓
Local LLM
  ↓
Python
  ↓
Piper
  ↓
Listen
```

**Finished when:** You can ask an original question out loud and hear an AI-generated answer.

This is the first version of your actual voice assistant!

## **Phase 4 – Making it feel like a conversation**

### **Project 12: Continuous conversation**



Intermediate

&#x20;45–60 minutes



**Goal:** Keep the program running rather than stopping after one question.

Learn:

- Python loops.
- Listening repeatedly.
- Handling interruptions.
- Gracefully exiting the program.

**Finished when:** You can ask several questions without restarting Python.

### **Project 13: Conversation context**



Intermediate

&#x20;45–60 minutes



**Goal:** Preserve the conversation between questions.

Example:

- You: "My favourite colour is blue."
- Assistant: "That's nice!"
- You: "What's my favourite colour?"
- Assistant: "Blue."

**Finished when:** The assistant can refer to things discussed earlier.

### **Project 14: Improve the listening experience**



Intermediate

&#x20;45–60 minutes



**Goal:** Make the microphone behave more naturally.

Learn:

- Voice activity detection.
- Detecting when you start speaking.
- Detecting when you stop speaking.
- Background noise handling.
- Preventing the assistant from listening to its own voice.

You can investigate a library such as `webrtcvad`.

**Finished when:** You don't have to manually specify how long to record each sentence.

### **Project 15: Make the assistant respond faster**



Intermediate

&#x20;60–90 minutes



**Goal:** Reduce the time between asking a question and hearing an answer.

Explore:

- Streaming LLM responses.
- Speaking responses in chunks.
- Avoiding unnecessary audio file creation.
- Measuring response times.

**Finished when:** The assistant can begin speaking before the LLM has finished generating its entire response.

## **Phase 5 – Turning it into a proper application**

### **Project 16: Organise the code**

**Goal:** Split the program into independent Python modules.

Move microphone handling, speech recognition, LLM communication and speech synthesis into separate files.

**Finished when:** Each component can be tested independently.

### **Project 17: Add configuration**

**Goal:** Avoid hardcoding settings throughout the program.

Create a configuration file for:

- Model selection.
- Voice selection.
- Microphone settings.
- LLM parameters.
- Conversation history length.

**Finished when:** You can change the voice or model without editing the main program.

### **Project 18: Add a simple interface**

**Goal:** Make the assistant easier to operate.

Start with a terminal interface showing:

- Listening status.
- Recognised speech.
- AI response.
- Errors and warnings.

You don't need a graphical interface yet.

**Finished when:** You can see what the assistant is doing at every stage.

### **Project 19: Final integration and testing**

**Goal:** Put everything together into one application.

Test:

- Starting and stopping.
- Multiple conversations.
- Unexpected microphone input.
- LLM errors.
- Missing model files.
- Offline operation.
- Memory consumption.

**Finished when:** You have a stable, locally running voice assistant.

## **The complete roadmap at a glance**

| Phase                      | Projects | Main learning                            |
| -------------------------- | -------- | ---------------------------------------- |
| 1. Individual technologies | 1–4      | Audio, microphone, TTS, STT              |
| 2. Local AI                | 5–7      | LLMs, Python integration, memory         |
| 3. Combining components    | 8–11     | Connecting speech and AI                 |
| 4. Conversation            | 12–15    | Natural interaction and performance      |
| 5. Complete application    | 16–19    | Structure, configuration and reliability |

## **A few ground rules I'd suggest**

1. **One project at a time.** Don't move on until the current project works.
2. **Keep projects small.** Ideally one new concept per project.
3. **Don't hide the complexity.** Understand what each library is doing rather than just copying code.
4. **Keep everything offline.** Download models and dependencies when needed, then disconnect from the internet to test.
5. **Keep working versions.** Each completed project should be saved so you can return to it.

## **How I'd like to approach the lessons**

For each project, I'd provide:

- A clear objective.
- A short explanation of the technology.
- Installation instructions.
- A small amount of Python code.
- An explanation of the code.
- A practical exercise.
- A completion test.

I'd also avoid introducing unnecessary libraries. The aim is to understand the underlying technologies, not become dependent on a complicated framework.

**My recommendation is to start with Project 1: Python audio playback.** We won't install an LLM, speech recognition or anything else yet. We'll get one small thing working, understand it, and move on.

Once we know your laptop's RAM and processor, we can also tailor the later projects and choose appropriately sized models.