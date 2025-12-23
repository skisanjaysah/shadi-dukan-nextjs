"use client";
import Image from "next/image";
import Link from "next/link";

import Slider from "react-slick";
import axios from "axios";
import React, { useEffect, useState } from "react";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import NextArrow from "../../components/Slider/NextArrow";
import PrevArrow from "../../components/Slider/PrevArrow";

type Track = {
  _id: string;
  title:string;
  lyrics: string;
  prompt: string;
  modelType: string;
  genre: string;
  mood: string;
  vocal_gender: string;
  instrument: string;
  duration: number;
  temperature: number;
  speed: string;
  language: string;
  format: string;
  tags: string[];
  url: string;
  bannerImage:string;
  createdAt: Date;
};

const Dashboard = () => {

  const [newSong, setNewSong] = useState<Track[]>([]);

  const settings = {
    dots: false,
    infinite: false,
    speed: 500,
    slidesToShow: 6.5,
    slidesToScroll: 1,
    autoplay: false,
    autoplaySpeed: 3000,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 3 } },
      { breakpoint: 768, settings: { slidesToShow: 2 } },
      { breakpoint: 640, settings: { slidesToShow: 1 } },
    ],
  };

  const albums = [
    {
      image: "/images/albums/1.jpg",
      title: "The Loneliest",
      artist: "Maneskin",
    },
    {
      image: "/images/albums/1.jpg",
      title: "Paint the town red",
      artist: "Doja Cat",
    },
    {
      image: "/images/albums/1.jpg",
      title: "Whatever it takes",
      artist: "Imagine Dragons",
    },
    {
      image: "/images/albums/1.jpg",
      title: "Lovin on me",
      artist: "Jack Harlow",
    },
    {
      image: "/images/albums/1.jpg",
      title: "Baixo",
      artist: "XX Anteria",
    },
    {
      image: "/images/albums/1.jpg",
      title: "Sorfcore",
      artist: "The neighbourhood",
    },
    {
      image: "/images/albums/1.jpg",
      title: "Blinding Lights",
      artist: "The Weeknd",
    },
  ];


  const hipHopTracks = [
    {
      id: 1,
      image: "/images/albums/1.jpg",
      title: "Skyfall Beats",
      artist: "Nightmares",
      plays: "10.3K",
      duration: "03:42",
    },
    {
      id: 2,
      image: "/images/albums/1.jpg",
      title: "Dream Chaser",
      artist: "Eclipse",
      plays: "8.9K",
      duration: "04:12",
    },
    {
      id: 3,
      image: "/images/albums/1.jpg",
      title: "Midnight Echo",
      artist: "Aurora",
      plays: "12.5K",
      duration: "02:58",
    },
    {
      id: 4,
      image: "/images/albums/1.jpg",
      title: "I Wannaa Be Yours",
      artist: "Arctic Monkeys",
      plays: "12.5K",
      duration: "02:58",
    },
  ];


  const popTracks = [
    {
      id: 1,
      image: "/images/albums/1.jpg",
      title: "We don’t care",
      artist: "Nightmares",
      plays: "10.3K",
      duration: "03:42",
    },
    {
      id: 2,
      image: "/images/albums/1.jpg",
      title: "Dream Chaser",
      artist: "Eclipse",
      plays: "8.9K",
      duration: "04:12",
    },
    {
      id: 3,
      image: "/images/albums/1.jpg",
      title: "Midnight Echo",
      artist: "Aurora",
      plays: "12.5K",
      duration: "02:58",
    },
    {
      id: 4,
      image: "/images/albums/1.jpg",
      title: "I Wannaa Be Yours",
      artist: "Arctic Monkeys",
      plays: "12.5K",
      duration: "02:58",
    },
  ];

  const rbTracks = [
    {
      id: 1,
      image: "/images/albums/1.jpg",
      title: "What Was I Made For",
      artist: "Nightmares",
      plays: "10.3K",
      duration: "03:42",
    },
    {
      id: 2,
      image: "/images/albums/1.jpg",
      title: "Dream Chaser",
      artist: "Eclipse",
      plays: "8.9K",
      duration: "04:12",
    },
    {
      id: 3,
      image: "/images/albums/1.jpg",
      title: "Midnight Echo",
      artist: "Aurora",
      plays: "12.5K",
      duration: "02:58",
    },
    {
      id: 4,
      image: "/images/albums/1.jpg",
      title: "I Wannaa Be Yours",
      artist: "Arctic Monkeys",
      plays: "12.5K",
      duration: "02:58",
    },
  ];

  const newSongsTracks = [
    {
      id: 1,
      image: "/images/albums/1.jpg",
      title: "What Was I Made For",
      artist: "Nightmares",
      plays: "10.3K",
      duration: "03:42",
    },
    {
      id: 2,
      image: "/images/albums/1.jpg",
      title: "Dream Chaser",
      artist: "Eclipse",
      plays: "8.9K",
      duration: "04:12",
    },
    {
      id: 3,
      image: "/images/albums/1.jpg",
      title: "Midnight Echo",
      artist: "Aurora",
      plays: "12.5K",
      duration: "02:58",
    },
    {
      id: 4,
      image: "/images/albums/1.jpg",
      title: "I Wannaa Be Yours",
      artist: "Arctic Monkeys",
      plays: "12.5K",
      duration: "02:58",
    },
  ];

  const genres = [
    { image: "/images/albums/1.jpg", category: "ELECTRONIC" },
    { image: "/images/albums/1.jpg", category: "INDIE" },
    { image: "/images/albums/1.jpg", category: "POP" },
    { image: "/images/albums/1.jpg", category: "ROCK" },
    { image: "/images/albums/1.jpg", category: "HIP HOP" },
    { image: "/images/albums/1.jpg", category: "JAZZ" },
  ];

  useEffect(() => {
    fetchSongs()
  }, []);

  // fetch
  const fetchSongs = async () => {
    try {
      const res = await fetch("/api/track");
      const json = await res.json();
      console.log("API response:", json);

      // If your backend returns { tracks: [...] }
      const arr = Array.isArray(json.tracks) ? json.tracks : Array.isArray(json) ? json : [];

      setNewSong(arr);
    } catch (err) {
      console.error(err);
    }
  };

  const moodColors: Record<string, string> = {
    emotional: "from-purple-500 to-pink-500",
    happy: "from-yellow-400 to-orange-500",
    dark: "from-black to-red-700",
    calm: "from-blue-400 to-teal-400",
    energetic: "from-red-500 to-yellow-500",
    sad: "from-gray-500 to-blue-500"
  };



  return (
    <div className="space-y-5">
      <section className="rounded-xl border border-white bg-white/10 backdrop-blur-2xl relative flex max-md:flex-wrap justify-between">
        <div className="-mt-14 md:-ml-10"><img src="/images/head-phone.png" alt="Head Phone" width={320} className="max-md:max-w-60" /></div>
        <div className="flex flex-col justify-center items-start space-y-5 max-md:p-4">

          <div className="space-y-3">
            <span className="px-5 py-2 inline-block text-sm bg-linear-to-r from-primary-200 to-primary-50 rounded-full font-semibold text-primary-500">New Challenge</span>
            <h1 className="xl:text-4xl text-3xl font-bold">Movie Character Song Challenge</h1>
            <p className="text-xl text-gray-500">Create a theme song for your favourite movie character!</p>
          </div>
          <Link href={'/create-music'} className="px-8 py-2.5 inline-flex font-semibold text-white rounded-xl bg-primary-500 hover:bg-primary-600">Create Now</Link>
        </div>
        <div className="flex items-end max-md:justify-end max-md:w-full -mr-5">
          <img src="/images/hands-holding-camera.png" alt="Head Phone" width={320} className="max-md:max-w-60" />
        </div>
      </section>

      <section className="">
        <div className="flex flex-wrap gap-y-6 -mx-2">
          {/* <div className="md:w-full w-full px-2">
            <div className="h-full md:p-4 p-3 rounded-xl border border-white bg-white/50 backdrop-blur-2xl relative space-y-6">
              <div className="flex">
                <h3 className="xl:text-xl lg:text-xl font-bold">Trending Songs</h3>
              </div>
              <Slider {...settings}>
                {albums.map((album, index) => (
                  <div key={index} className="items px-2">
                    <div className="rounded-xl overflow-hidden relative">
                      <img
                        src={album.image}
                        alt={album.title}
                        className="w-full rounded-t-lg"
                      />
                      <button
                        className="absolute inset-0 p-5 flex items-end justify-center bg-black/30 rounded-t-lg cursor-pointer"
                        aria-label="Play"
                      >
                        <span className="size-12 rounded-full bg-white inline-flex justify-center items-center">
                          <img src="/images/icons/play.svg" alt="Play" width={24} />
                        </span>
                      </button>
                    </div>
                    <div className="p-4 text-center space-y-1">
                      <h3 className="font-semibold leading-none">{album.title}</h3>
                      <p className="text-sm text-gray-500">{album.artist}</p>
                    </div>
                  </div>
                ))}
              </Slider>
            </div>
          </div> */}

          <div className="md:w-1/2 w-full px-2">
            <div className="h-full md:p-4 p-3 rounded-xl border border-white bg-white/50 backdrop-blur-2xl relative space-y-6">
              <div className="flex justify-between gap-4">
                <h3 className="xl:text-2xl lg:text-xl font-bold">Hip Hop</h3>
                <Link href="dashboard/hip-hop" className="font-medium text-primary-500">See All</Link>
              </div>
              <div className="space-y-5">
                {hipHopTracks.map((track, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between w-full rounded-lg"
                  >
                    {/* Left */}
                    <div className="flex items-center gap-3">
                      <img
                        src={track.image}
                        alt={track.title}
                        className="w-12 h-12 rounded-md object-cover"
                      />

                      <div>
                        <h3 className="font-semibold text-base">{track.title}</h3>
                        <p className="text-gray-500 text-sm">{track.artist}</p>
                      </div>
                    </div>

                    {/* Right */}
                    <div className="flex items-center gap-5 text-gray-500">
                      <div className="flex items-center gap-1 text-sm">
                        <img
                          src="/images/icons/play-circle.svg"
                          className="w-4 icon-gray-500"
                          alt=""
                        />
                        <span>{track.plays}</span>
                      </div>

                      <div className="flex items-center gap-1 text-sm">
                        <img src="/images/icons/clock.svg" className="w-4 icon-gray-500" alt="" />
                        <span>{track.duration}</span>
                      </div>

                      <div className="flex items-center gap-1">
                        <button className="size-8 flex justify-center items-center cursor-pointer">
                          <img src="/images/icons/heart.svg" className="w-5" alt="" />
                        </button>

                        <button className="size-8 flex justify-center items-center cursor-pointer">
                          <img src="/images/icons/share.svg" className="w-5" alt="" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="md:w-1/2 w-full px-2">
            <div className="h-full md:p-4 p-3 rounded-xl border border-white bg-white/50 backdrop-blur-2xl relative space-y-6 flex flex-col">
              <div className="flex justify-between gap-4">
                <h3 className="xl:text-2xl lg:text-xl font-bold">Discover More Genres</h3>
                <a href="#" className="font-medium text-primary-500">See All</a>
              </div>

              <div className="flex flex-wrap gap-y-3 -mx-1.5 flex-1">
                {genres.map((genre, index) => (
                  <div key={index} className="md:w-1/3 w-1/2 px-1.5">
                    <div className="flex justify-center items-center relative p-4 rounded-xl overflow-hidden h-full">
                      <div className="absolute inset-0">
                        <img src={genre.image} alt={genre.category} className="size-full" />
                      </div>
                      <div className="size-full p-4 text-center rounded-lg bg-white/30 relative flex justify-center items-center">
                        <h4 className="font-semibold uppercase text-white">{genre.category}</h4>
                      </div>
                    </div>
                  </div>
                ))}

              </div>
            </div>
          </div>

          <div className="md:w-1/2 w-full px-2">
            <div className="h-ful md:p-4 p-3 rounded-xl border border-white bg-white/50 backdrop-blur-2xl relative space-y-6">
              <div className="flex justify-between gap-4">
                <h3 className="xl:text-2xl lg:text-xl font-bold">Pop</h3>
                <a href="#" className="font-medium text-primary-500">See All</a>
              </div>
              <div className="space-y-5">
                {popTracks.map((track, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between w-full rounded-lg"
                  >
                    {/* Left */}
                    <div className="flex items-center gap-3">
                      <img
                        src={track.image}
                        alt={track.title}
                        className="w-12 h-12 rounded-md object-cover"
                      />

                      <div>
                        <h3 className="font-semibold text-base">{track.title}</h3>
                        <p className="text-gray-500 text-sm">{track.artist}</p>
                      </div>
                    </div>

                    {/* Right */}
                    <div className="flex items-center gap-5 text-gray-500">
                      <div className="flex items-center gap-1 text-sm">
                        <img
                          src="/images/icons/play-circle.svg"
                          className="w-4 icon-gray-500"
                          alt=""
                        />
                        <span>{track.plays}</span>
                      </div>

                      <div className="flex items-center gap-1 text-sm">
                        <img src="/images/icons/clock.svg" className="w-4 icon-gray-500" alt="" />
                        <span>{track.duration}</span>
                      </div>

                      <div className="flex items-center gap-1">
                        <button className="size-8 flex justify-center items-center cursor-pointer">
                          <img src="/images/icons/heart.svg" className="w-5" alt="" />
                        </button>

                        <button className="size-8 flex justify-center items-center cursor-pointer">
                          <img src="/images/icons/share.svg" className="w-5" alt="" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="md:w-1/2 w-full px-2">
            <div className="h-full md:p-4 p-3 rounded-xl border border-white bg-white/50 backdrop-blur-2xl relative space-y-6">
              <div className="flex justify-between gap-4">
                <h3 className="xl:text-2xl lg:text-xl font-bold">R & B</h3>
                <a href="#" className="font-medium text-primary-500">See All</a>
              </div>
              <div className="space-y-5">
                {rbTracks.map((track, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between w-full rounded-lg"
                  >
                    {/* Left */}
                    <div className="flex items-center gap-3">
                      <img
                        src={track.image}
                        alt={track.title}
                        className="w-12 h-12 rounded-md object-cover"
                      />

                      <div>
                        <h3 className="font-semibold text-base">{track.title}</h3>
                        <p className="text-gray-500 text-sm">{track.artist}</p>
                      </div>
                    </div>

                    {/* Right */}
                    <div className="flex items-center gap-5 text-gray-500">
                      <div className="flex items-center gap-1 text-sm">
                        <img
                          src="/images/icons/play-circle.svg"
                          className="w-4 icon-gray-500"
                          alt=""
                        />
                        <span>{track.plays}</span>
                      </div>

                      <div className="flex items-center gap-1 text-sm">
                        <img src="/images/icons/clock.svg" className="w-4 icon-gray-500" alt="" />
                        <span>{track.duration}</span>
                      </div>

                      <div className="flex items-center gap-1">
                        <button className="size-8 flex justify-center items-center cursor-pointer">
                          <img src="/images/icons/heart.svg" className="w-5" alt="" />
                        </button>

                        <button className="size-8 flex justify-center items-center cursor-pointer">
                          <img src="/images/icons/share.svg" className="w-5" alt="" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="md:w-full w-full px-2">
            <div className="md:p-4 p-3 rounded-xl border border-white bg-white/50 backdrop-blur-2xl relative space-y-6">
              <div className="flex justify-between gap-4">
                <h3 className="xl:text-2xl lg:text-xl font-bold">New Songs</h3>
                <a href="#" className="font-medium text-primary-500">See All</a>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <tbody>
                    {newSong?.map((track: any, index) => (
                      <tr key={index}>
                        <td className="p-2 w-12">
                          <div className="w-12">
                            <img
                              src={"/images/icons/music_icon.svg"}
                              alt={track?.title}
                              className="w-12 h-12 rounded-md object-cover"
                            />
                          </div>
                        </td>
                        <td className="p-2 font-medium text-nowrap">
                          {track?.title}
                        </td>
                        <td className="p-2 text-gray-500">
                          {track?.mood}
                        </td>
                        <td className="p-2">
                          <div className="flex items-center gap-1 text-sm px-2">
                            <img
                              src="/images/icons/play-circle.svg"
                              className="w-4 icon-gray-500"
                              alt=""
                            />
                            <span>{track.plays}</span>
                          </div>
                        </td>
                        <td className="p-2">
                          <div className="flex items-center gap-1 text-sm px-2">
                            <img src="/images/icons/clock.svg" className="w-4 icon-gray-500" alt="" />
                            <span>{track.duration}</span>
                          </div>
                        </td>
                        <td className="p-2">
                          <Link href={track?.url} className="flex items-center gap-1 text-sm px-2">
                            <img src="/images/icons/download.svg" className="w-6 icon-gray-500" alt="" />
                          </Link>
                        </td>
                        <td className="p-2">
                          <div className="flex justify-end items-center gap-1 px-2">
                            <button className="size-8 flex justify-center items-center cursor-pointer">
                              <img src="/images/icons/heart.svg" className="w-5" alt="" />
                            </button>

                            <button className="size-8 flex justify-center items-center cursor-pointer">
                              <img src="/images/icons/share.svg" className="w-5" alt="" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>


    </div>
  );
}

export default Dashboard