import { useState } from "react";
import clsx from "clsx";
import moment from "moment";

import { useAppContext } from "../context/AppContext";
import { assets } from "../assets/assets";

function Sidebar({ isMenuOpen, setIsMenuOpen }) {
  const {
    user,
    chats,
    selectedChat,
    setSelectedChat,
    theme,
    setTheme,
    navigate,
  } = useAppContext();

  const [search, setSearch] = useState("");

  const query = search.toLowerCase();
  const visibleChats = chats.filter((chat) => {
    const label = chat.messages[0]?.content ?? chat.name;
    return label.toLowerCase().includes(query);
  });

  return (
    <div
      className={clsx(
        "flex flex-col h-screen min-w-72 p-5 border-r border-[#80609F]/30 transition-all duration-500 max-md:absolute left-0 z-1",
        "dark:bg-gradient-to-b from-[#242124]/30 to-[#000000]/30",
        !isMenuOpen && "max-md:-translate-x-full",
      )}
    >
      {/* Logo */}
      <img
        src={theme === "dark" ? assets.logo_full : assets.logo_full_dark}
        alt="Logo"
        className="w-full max-w-48"
      />

      {/* New Chat Button */}
      <button className="flex justify-center items-center w-full py-2 mt-10 text-white bg-gradient-to-r from-[#A456F7] to-[#3D81F6] text-sm rounded-md cursor-pointer">
        <span className="mr-2 text-xl">+</span>
        New Chat
      </button>

      {/* Search conversations */}
      <div className="flex items-center gap-2 p-3 mt-4 border border-gray-400 dark:border-white/20 rounded-md">
        <img src={assets.search_icon} className="w-4 not-dark:invert" alt="" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search conversations"
          aria-label="Search conversations"
          className="text-xs placeholder:text-gray-400 outline-none"
        />
      </div>

      {/* Recent chats */}
      {chats.length > 0 && <p className="mt-4 text-sm">Recent chats</p>}

      <div className="mt-3 min-h-0 flex-1 space-y-3 overflow-y-auto py-4 text-sm mask-[linear-gradient(to_bottom,transparent,black_12px,black_calc(100%-12px),transparent)]">
        {visibleChats.map((chat) => (
          <div
            key={chat._id}
            className={clsx(
              "p-2 px-4 border border-gray-300 rounded-md cursor-pointer flex justify-between group",
              "dark:bg-[#57317C]/10 dark:border-[#80609F]/15",
            )}
            onClick={() => {
              navigate("/");
              setSelectedChat(chat);
              setIsMenuOpen(false);
            }}
          >
            <div>
              <p className="truncate w-full">
                {chat.messages[0]?.content?.slice(0, 32) ?? chat.name}
              </p>
              <p className="text-xs text-gray-500 dark:text-[#B1A6C0]">
                {moment(chat.updatedAt).fromNow()}
              </p>
            </div>

            <img
              src={assets.bin_icon}
              alt="Delete chat"
              className="w-4 hidden group-hover:block cursor-pointer transition-opacity duration-300 not-dark:invert"
            />
          </div>
        ))}
      </div>

      {/* Community Images */}
      <button
        type="button"
        onClick={() => {
          navigate("/community");
          setIsMenuOpen(false);
        }}
        className={clsx(
          "flex items-center gap-2 p-3 mt-4 border border-gray-300 rounded-md cursor-pointer hover:scale-103 transition-all",
          "dark:border-white/15",
        )}
      >
        <img
          src={assets.gallery_icon}
          className="w-4.5 not-dark:invert"
          alt=""
        />
        <span className="text-sm">Community Images</span>
      </button>

      {/* Credit Purchase Option */}
      <button
        type="button"
        onClick={() => {
          navigate("/credits");
          setIsMenuOpen(false);
        }}
        className={clsx(
          "flex items-center gap-2 p-3 mt-4 border border-gray-300 rounded-md cursor-pointer hover:scale-103 transition-all",
          "dark:border-white/15",
        )}
      >
        <img src={assets.diamond_icon} className="w-4.5 dark:invert" alt="" />
        <div className="flex flex-col text-sm">
          <p>Credits: {user?.credits}</p>
          <p className="text-xs text-gray-400">
            Purchase credits to use quickgpt
          </p>
        </div>
      </button>

      {/* Dark Mode Toggle */}
      <button
        type="button"
        className={clsx(
          "flex items-center justify-between gap-2 p-3 mt-4 border border-gray-300 rounded-md",
          "dark:border-white/15",
        )}
      >
        <div className="flex items-center gap-2 text-sm">
          <img className="w-4 not-dark:invert" src={assets.theme_icon} alt="" />
          <p>Dark Mode</p>
        </div>

        <label className="relative inline-flex items-center cursor-pointer">
          <input
            type="checkbox"
            className="sr-only peer"
            checked={theme === "dark"}
            onChange={() => setTheme(theme === "dark" ? "light" : "dark")}
          />

          <div className="w-9 h-5 bg-gray-400 rounded-full peer-checked:bg-purple-600 transition-all" />
          <span className="absolute left-1 top-1 w-3 h-3 bg-white rounded-full transition-transform peer-checked:translate-x-4" />
        </label>
      </button>

      {/* User Account */}
      <button
        type="button"
        className={clsx(
          "flex items-center gap-3 p-3 mt-4 border border-gray-300 rounded-md cursor-pointer group",
          "dark:border-white/15",
        )}
      >
        <img
          src={assets.user_icon}
          className="w-7 rounded-full not-dark:invert"
          alt=""
        />
        <p className="flex-1 text-sm dark:text-primary truncate">
          {user ? user.name : "Login your account"}
        </p>

        {user && (
          <img
            src={assets.logout_icon}
            className="h-4 hidden group-hover:block cursor-pointer not-dark:invert"
            alt="Logout"
          />
        )}
      </button>

      <img
        onClick={() => setIsMenuOpen(false)}
        src={assets.close_icon}
        className="w-5 h-5 absolute top-5 right-5 cursor-pointer md:hidden not-dark:invert"
        alt=""
      />
    </div>
  );
}

export default Sidebar;
