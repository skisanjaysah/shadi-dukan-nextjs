"use client";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import { toast } from "react-hot-toast";

interface CreatePrompt {
  title: string;
  lyrics: string;
  inputText:string;
  prompt: string;
  model: string;
  genre: string;
  mood: string;
  vocal_gender: string;
  instrument: string;
  duration: string;
  temperature: string;
  speed: string;
  language: string;
  format: string;
  tags: string[];
}

const page = () => {
  const router = useRouter();
  const [createPrompt, setCreatePrompt] = useState<CreatePrompt>({
    lyrics: "",
    inputText:"",
    title: "",
    prompt: "",
    model: "auto",
    genre: "",
    mood: "",
    vocal_gender: "",
    instrument: "",
    duration: "",
    temperature: "",
    speed: "slow",
    language: "en",
    format: "mp3",
    tags: [],        // IMPORTANT (prevents error)
  });

  const demoPayload = {
    title: "[Verse]\nIn the stormy night, I wander alone...",
    lyrics: "[Verse]\nIn the stormy night, I wander alone...",
    prompt: "r&b slow emotional male vocals with atmospheric pads",
    model: "auto",
    genre: "r&b",
    mood: "emotional",
    vocal_gender: "male",
    instrument: "piano, soft pads, smooth bass",
    duration: 45,
    temperature: 0.65,
    speed: "slow",
    language: "en",
    format: "mp3",
    tags: ["slow", "rnb", "emotional"],
  }

  const [promptError, setPromptError] = useState({
    title: "",
    lyrics: "",
    inputText:"",
    prompt: "",
    model: "",
    genre: "",
    mood: "",
    vocal_gender: "",
    instrument: "",
    duration: "",
    temperature: "",
    speed: "",
    language: "",
    format: "",
    tags: [],
  });
  const [buttonDisabled, setButtonDisabled] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const [active, setActive] = useState("easy");
  const [activeTab, setActiveTab] = useState("lyrics");

  const tabs = [
    {
      id: "lyrics",
      label: "Lyrics",
      title: "Lyrics",
    },
    {
      id: "instrumental",
      label: "Instrumental",
      title: "Instrumental",
    },
  ];

  // Find current active tab object
  const currentTab = tabs.find((tab) => tab.id === activeTab);

  const options = [
    "Emotional",
    "Instrumental Loop",
    "Upbeat",
    "Energetic",
    "Relaxing",
    "Chill",
    "Epic",
    "Cinematic",
    "Dark",
    "Intense",
    "Groovy",
    "Minimal",
    "Dramatic",
    "Suspenseful",
    "Simple",
    "Funky"
  ];

  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});

  console.log("checkedItemscheckedItemscheckedItems", checkedItems)


  const handleChange = (label: string) => {
    setCheckedItems(prev => {
      const isChecked = !prev[label];

      setCreatePrompt(prevPrompt => {
        const oldTags = prevPrompt.tags;

        const updatedTags = isChecked
          ? oldTags.includes(label) ? oldTags : [...oldTags, label]
          : oldTags.filter(t => t !== label);

        return {
          ...prevPrompt,
          tags: updatedTags,
          prompt: buildPrompt(prevPrompt.inputText, updatedTags)
        };
      });

      return { ...prev, [label]: isChecked };
    });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const text = e.target.value;

    setCreatePrompt(prev => ({
      ...prev,
      inputText: text,
      prompt: buildPrompt(text, prev.tags)
    }));
  };


  const handleUnChecked = () => {
    setCheckedItems({});

    setCreatePrompt(prevPrompt => ({
      ...prevPrompt,
      tags: [],
      prompt: ""
    }));
  };

  const createMusic = async () => {
    try {
      setLoading(true);

      const payload = {
        ...createPrompt,
      };

      const res = await axios.post("/api/track", payload);

      console.log("Music created:", res.data);

    } catch (error: any) {
      const msg =
        error.response?.data?.error?.message ||
        error.response?.data?.message ||
        error.message;

      toast.error(msg);
      console.log("Error:", msg);
      // setCheckedItems({});
      // setCreatePrompt({
      //   title: "",
      //   lyrics: "",
      //   inputText:"",
      //   prompt: "",
      //   model: "auto",
      //   genre: "",
      //   mood: "",
      //   vocal_gender: "",
      //   instrument: "",
      //   duration: "",
      //   temperature: "",
      //   speed: "slow",
      //   language: "en",
      //   format: "mp3",
      //   tags: [],
      // }
      // );

    } finally {
      setLoading(false);
      setCheckedItems({});
      setCreatePrompt({
        title: "",
        lyrics: "",
        inputText:"",
        prompt: "",
        model: "auto",
        genre: "",
        mood: "",
        vocal_gender: "",
        instrument: "",
        duration: "",
        temperature: "",
        speed: "slow",
        language: "en",
        format: "mp3",
        tags: [],
      }
      );
    }
  };

  const handleSelectVocalGender = (element: string) => {
    if (element) {
      setCreatePrompt((prev) => ({
        ...prev,
        vocal_gender: element,
      }));
      return;
    }
  }

  const generateLyrics = async () => {
    try {
      const res = await axios.post("/api/lyrics", {
        prompt: createPrompt.lyrics,
      });

      setCreatePrompt((prev) => ({
        ...prev,
        lyrics: res.data?.lyrics || "",
      }));

      console.log("Generated Lyrics:", res.data);
    } catch (err) {
      console.error("Error:", err);
    }
  };

  const buildPrompt = (inputText: string, tags: string[]) => {
    const allWords = [...inputText.split(" "), ...tags];

    // remove empty values + dedupe words
    const unique = [...new Set(allWords.filter(Boolean))];

    return unique.join(" ");
  };


  return (
    <div className="space-y-6">
      {/* <div className='flex gap-2'>
        <div className="flex items-center light-dark-icon relative w-full">
          <input type="text" placeholder="Enter song title" className="w-full px-3 py-2 pr-10 border border-gray-200 bg-white rounded-lg shadow-lg focus:outline-0 focus:border-primary-500" />
          <button type="button" className="w-8 h-8 p-0! flex-none flex! justify-center items-center rounded-lg hover:bg-gray-100 absolute right-1 cursor-pointer ">
            <img src="/images/icons/search.svg" alt="Search" className="icon-img" />
          </button>
        </div>
        <div className='flex flex-wrap gap-2'>
          <div className="flex bg-white rounded-lg p-1 shadow-lg w-[180px]">
            <button
              onClick={() => setActive("easy")}
              className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all
                ${active === "easy"
                  ? "bg-primary-500 text-white shadow"
                  : "text-gray-500"
                }
              `}
            >
              Easy
            </button>
            <button
              onClick={() => setActive("custom")}
              className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all
                ${active === "custom"
                  ? "bg-primary-500 text-white shadow"
                  : "text-gray-500"
                }
              `}
            >
              Custom
            </button>
          </div>
        </div>
      </div> */}

      <div className="flex flex-wrap gap-y-6 -mx-2">
        <div className="md:w-1/2 w-full px-2">
          <div className="space-y-6">
            <div className="md:p-4 p-3 rounded-xl border border-white bg-white/50 backdrop-blur-2xl relative space-y-4">
              <div className="flex justify-between items-center gap-4">
                <h3 className="xl:text-2xl lg:text-xl font-bold">Song Title</h3>
                <ul className="flex items-center gap-2">
                  {/* {tabs.map((tab) => (
                    <li key={tab.id}>
                      <button
                        onClick={() => setActiveTab(tab.id)}
                        className={`px-5 py-2 text-sm font-medium rounded-lg transition cursor-pointer
                        ${activeTab === tab.id
                            ? "bg-primary-500 text-white"
                            : "bg-gray-100 text-gray-500 hover:bg-primary-500 hover:text-white"
                          }
                      `}
                      >
                        {tab.label}
                      </button>
                    </li>
                  ))} */}
                  <li>
                    <button className="size-9 p-1 flex justify-center items-center rounded-lg bg-gray-100 hover:bg-primary-500 hover:[&_img]:icon-white cursor-pointer">
                      <img src="/images/icons/trash.svg" alt="" className="icon-gray-500" />
                    </button>
                  </li>
                </ul>
              </div>
              <div className="space-y-3">
                <div className="flex items-center light-dark-icon relative w-full">
                  <input
                    type="text"
                    id="title"
                    placeholder="Enter song title"
                    className="w-full px-3 py-2 pr-10 border border-primary-200 bg-primary-50 rounded-lg focus:outline-0 focus:border-primary-500"
                    onChange={(e) => {
                      setCreatePrompt({ ...createPrompt, title: e.target.value });
                      setPromptError({ ...promptError, title: "" });
                    }}
                    value={createPrompt.title}
                  />
                </div>
              </div>
            </div>

            <div className="md:p-4 p-3 rounded-xl border border-white bg-white/50 backdrop-blur-2xl relative space-y-4">
              <div className="flex justify-between items-center gap-4">
                <h3 className="xl:text-2xl lg:text-xl font-bold">Vocal Gender</h3>
                <div className="flex gap-2">
                  <label className="">
                    <input type="radio" name="gender" className="hidden peer" />
                    <span onClick={() => handleSelectVocalGender("male")} className="cursor-pointer select-none rounded-lg border border-gray-200 bg-gray-100 px-10 py-2 text-center text-gray-400 text-sm font-medium transition-colors duration-300 ease-in-out block peer-checked:bg-orange-500 peer-checked:text-white">
                      Male
                    </span>
                  </label>

                  <label className="">
                    <input type="radio" name="gender" className="hidden peer" />
                    <span onClick={() => handleSelectVocalGender("male")} className="cursor-pointer select-none rounded-lg border border-gray-200 bg-gray-100 px-10 py-2 text-center text-gray-400 text-sm font-medium transition-colors duration-300 ease-in-out block peer-checked:bg-orange-500 peer-checked:text-white">
                      Female
                    </span>
                  </label>
                </div>
              </div>
            </div>
            <div className="md:p-4 p-3 rounded-xl border border-white bg-white/50 backdrop-blur-2xl relative space-y-4">
              <div className="flex justify-between items-center gap-4">
                <h3 className="xl:text-2xl lg:text-xl font-bold">Prompt</h3>
                <ul className="flex items-center gap-2">
                  <li>
                    <button onClick={createMusic} className="w-full px-5 py-3 font-semibold text-white rounded-xl bg-primary-500 hover:bg-primary-600 duration-300 cursor-pointer">{loading ? "Processing" : "Create"}</button>
                  </li>
                  <li>
                    <button onClick={handleUnChecked} className="size-9 p-1 flex justify-center items-center rounded-lg bg-gray-100 hover:bg-primary-500 hover:[&_img]:icon-white cursor-pointer">
                      <img src="/images/icons/trash.svg" alt="" className="icon-gray-500" />
                    </button>
                  </li>
                </ul>
              </div>
              <div className="space-y-3">
                <div className="flex items-center light-dark-icon relative w-full">
                  <input
                    type="text"
                    id="prompt"
                    placeholder="Enter song prompt"
                    className="w-full px-3 py-2 pr-10 border border-primary-200 bg-primary-50 rounded-lg focus:outline-0 focus:border-primary-500"
                    // onChange={(e) => {
                    //   setCreatePrompt({ ...createPrompt, prompt: e.target.value });
                    //   setPromptError({ ...promptError, prompt: "" });
                    // }}
                    onChange={handleInputChange}
                    value={createPrompt.prompt}
                  />
                </div>
                <div className="flex flex-wrap gap-2">
                  {options.map((label: any, idx: number) => (
                    <label key={idx} className="">
                      <input
                        type="checkbox"
                        className="hidden peer"
                        checked={!!checkedItems[label]}
                        onChange={() => handleChange(label)}
                        id={`checkbox-${idx}`}
                      />
                      <span
                        className="cursor-pointer select-none rounded-full border border-gray-300 px-6 py-2 text-sm font-medium text-gray-500
          transition-colors duration-300 ease-in-out peer-checked:bg-orange-500 peer-checked:text-white 
          peer-checked:border-orange-500 block"
                      >
                        {label}
                      </span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="md:w-1/2 w-full px-2">
          <div className="space-y-6 h-full">
            <div className="h-full md:p-4 p-3 rounded-xl border border-white bg-white/50 backdrop-blur-2xl relative space-y-4">
              <div className="flex justify-between items-center gap-4">
                <h3 className="xl:text-2xl lg:text-xl font-bold">Song Lyrics</h3>
                <ul className="flex items-center gap-2">
                  <li>
                    <button className="size-9 p-1 flex justify-center items-center rounded-lg bg-gray-100 hover:bg-primary-500 hover:[&_img]:icon-white cursor-pointer">
                      <img src="/images/icons/copy.svg" alt="" className="icon-gray-500" />
                    </button>
                  </li>
                  <li>
                    <button className="size-9 p-1 flex justify-center items-center rounded-lg bg-gray-100 hover:bg-primary-500 hover:[&_img]:icon-white cursor-pointer">
                      <img src="/images/icons/trash.svg" alt="" className="icon-gray-500" />
                    </button>
                  </li>
                </ul>
              </div>
              <div className="h-full space-y-3">
                <div className="h-[calc(100%-150px)] p-4 rounded-xl text-gray-500 border border-primary-200 bg-primary-500/5">
                  {/* {tabs.find((tab) => tab.id === activeTab)?.content} */}
                  <textarea
                    className="w-full h-full p-3 bg-transparent outline-none resize-none"
                    onChange={(e) => {
                      setCreatePrompt({ ...createPrompt, lyrics: e.target.value });
                      setPromptError({ ...promptError, lyrics: "" });
                    }}
                    value={createPrompt.lyrics}
                  />
                </div>
                <ul className="flex flex-wrap gap-2">
                  <li>
                    <button className="px-4 py-2 text-sm font-medium text-gray-500 rounded-lg bg-white inline-flex gap-1 [&_img]:icon-gray-500 hover:text-white hover:bg-primary-500 hover:[&_img]:icon-white cursor-pointer">
                      <img src="/images/icons/optimize.svg" alt="" />Lyric Optimize
                    </button>
                  </li>
                  <li>
                    <button className="px-4 py-2 text-sm font-medium text-gray-500 rounded-lg bg-white inline-flex gap-1 [&_img]:icon-gray-500 hover:text-white hover:bg-primary-500 hover:[&_img]:icon-white cursor-pointer">
                      <img src="/images/icons/menu.svg" alt="" />Section</button>
                  </li>
                  <li>
                    <button className="px-4 py-2 text-sm font-medium text-gray-500 rounded-lg bg-white inline-flex gap-1 [&_img]:icon-gray-500 hover:text-white hover:bg-primary-500 hover:[&_img]:icon-white cursor-pointer">
                      <img src="/images/icons/pencil.svg" alt="" />Write next line
                    </button>
                  </li>
                  <li>
                    <button className="px-4 py-2 text-sm font-medium text-gray-500 rounded-lg bg-white inline-flex gap-1 [&_img]:icon-gray-500 hover:text-white hover:bg-primary-500 hover:[&_img]:icon-white cursor-pointer">
                      <img src="/images/icons/check.svg" alt="" />Use this
                    </button>
                  </li>
                  <li>
                    <button className="px-4 py-2 text-sm font-medium text-gray-500 rounded-lg bg-white inline-flex gap-1 [&_img]:icon-gray-500 hover:text-white hover:bg-primary-500 hover:[&_img]:icon-white cursor-pointer">
                      <img src="/images/icons/optimize.svg" alt="" />Optimize</button>
                  </li>
                  <li>
                    <button onClick={generateLyrics} className="px-4 py-2 text-sm font-medium text-gray-500 rounded-lg bg-white inline-flex gap-1 [&_img]:icon-gray-500 hover:text-white hover:bg-primary-500 hover:[&_img]:icon-white cursor-pointer">
                      <img src="/images/icons/plus.svg" alt="" />Generate Lyrics</button>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>


        {/* <div className="md:w-1/2 w-full px-2">
          <button onClick={createMusic} className="w-full px-5 py-3 font-semibold text-white rounded-xl bg-primary-500 hover:bg-primary-600 duration-300 cursor-pointer">{loading?"Processing":"Create"}</button>
        </div> */}

      </div>
    </div>
  );
};

export default page;