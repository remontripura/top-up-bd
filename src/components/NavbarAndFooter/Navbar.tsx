"use client";

import React, { useState, useEffect } from "react";
import { LuMenu } from "react-icons/lu";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import Cookies from "js-cookie";
import MainContainer from "@/shared/container/MainContainer";
import { useAuthStore } from "@/lib/store/authStore/authStore";

type NavItem = {
  id: number;
  pathName: string;
  label: string;
};

export const navItems: NavItem[] = [
  { id: 3, pathName: "/top-up", label: "Top Up" },
  { id: 2, pathName: "/contact-us", label: "Contact Us" },

];

function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const media = window.matchMedia(query);
    if (media.matches !== matches) {
      setMatches(media.matches);
    }
    const listener = () => setMatches(media.matches);
    media.addEventListener("change", listener);
    return () => media.removeEventListener("change", listener);
  }, [matches, query]);

  return matches;
}

const Navbar = () => {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const isDesktop = useMediaQuery("(min-width: 768px)");
  const { user, reset, token } = useAuthStore.getState();

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();
  };

  useEffect(() => {
    if (isDesktop) {
      setIsSheetOpen(false);
    }
  }, [isDesktop]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isActive = (path: string) => {
    if (path === "/") return pathname === path;
    return pathname.startsWith(path);
  };

  const [hoverValue, setHovervalue] = useState("");
  const handleLogout = () => {
    reset();
    window.location.reload();
    Cookies.remove("gmpapa_token");
  };
  return (
    <header
      className={cn(
        "fixed top-0 z-50 w-full transition-all duration-500",
        isScrolled
          ? "bg-white/30 backdrop-blur-md shadow-md py-3"
          : "bg-[#f5f5f5] py-5 shadow-none"
      )}

    >
      <MainContainer>
        <div className="mx-auto flex items-center justify-between px-3">
          <div className="block md:hidden">
            <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="cursor-pointer">
                  <LuMenu className="size-8  text-gray-800 rounded cursor-pointer" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[300px] sm:w-[400px]">
                <div className="flex flex-col gap-6 py-6">
                  <Link href="/" className="flex items-center">
                    <h6 className="text-xl font-bold text-black pl-3">
                      TopupBd
                    </h6>
                  </Link>
                  <nav className="flex flex-col space-y-1">
                    {navItems.map((item: NavItem) => (
                      <Link
                        key={item.id}
                        href={item.pathName}
                        className={cn(
                          "text-[14px] text-[#3d3d3d] dark:text-gray-200 hover:text-blue-500 list-none hover:bg-[var(--custom-orange)] px-3 py-2 rounded-md transition-colors",
                          isActive(item.pathName) &&
                          "bg-[var(--custom-orange)] text-white"
                        )}
                        onClick={() => setIsSheetOpen(false)}
                      >
                        {item.label}
                      </Link>
                    ))}
                  </nav>
                </div>
              </SheetContent>
            </Sheet>
          </div>

          <div className="flex items-center">
            <Link href="/" className="md:flex items-center hidden">
              <h6 className="text-xl font-bold text-black dark:text-white">
                TopupBd
              </h6>
            </Link>

            {!token &&
              <div className="flex items-center gap-2 md:hidden">
                <Link href="/login">
                  <Button className="bg-main text-white border border-[#ffffff6c] hover:text-primary px-4 py-1 h-fit rounded hover:bg-main cursor-pointer">
                    Login
                  </Button>
                </Link>
                <Link href="/sign-up">
                  <Button className="bg-main text-white border border-[#ffffff6c] hover:text-primary px-4 py-1 h-fit rounded hover:bg-main cursor-pointer">
                    Sign Up
                  </Button>
                </Link>
              </div>}

          </div>
          <div className="hidden md:flex items-center gap-5">
            <NavigationMenu>
              <NavigationMenuList>
                {navItems.map((item: NavItem) => (
                  <NavigationMenuItem key={item.id} className="group relative">
                    <Link href={item.pathName} legacyBehavior passHref>
                      <NavigationMenuLink
                        onMouseEnter={() => setHovervalue(item.label)}
                        onMouseLeave={() => setHovervalue("")}
                        className={cn(
                          navigationMenuTriggerStyle(),
                          "relative px-4 py-2 text-black dark:text-white transition-colors duration-200 hover:text-[var(--custom-orange)]"
                        )}
                      >
                        <span className="relative z-10">{item.label}</span>
                        <span
                          className={cn(
                            "absolute bottom-0 left-0 h-0.5 bg-[var(--custom-orange)] origin-left transition-all duration-300 ease-in-out",
                            hoverValue === item.label ? "w-full" : "w-0"
                          )}
                        />
                        {isActive(item.pathName) && (
                          <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[var(--custom-orange)]" />
                        )}
                      </NavigationMenuLink>
                    </Link>
                  </NavigationMenuItem>
                ))}
              </NavigationMenuList>
            </NavigationMenu>

            <div className="flex items-center gap-2">
              {!token ? (
                <div className="flex items-center gap-2">
                  <Link href="/login">
                    <Button className="bg-main text-white border border-[#ffffff6c] hover:text-primary px-4 py-1 h-fit rounded hover:bg-main cursor-pointer">
                      Login
                    </Button>
                  </Link>
                  <Link href="/sign-up">
                    <Button className="bg-main text-white border border-[#ffffff6c] hover:text-primary px-4 py-1 h-fit rounded hover:bg-main cursor-pointer">
                      Sign Up
                    </Button>
                  </Link>
                </div>
              ) : (
                <DropdownMenu>
                  <DropdownMenuTrigger
                    asChild
                    className="border border-white size-10 flex justify-center items-center rounded-full font-semibold cursor-pointer hover:border-2"
                  >
                    <p> {getInitials(user?.name ?? "")}</p>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild>
                      <Link href="/profile" className="cursor-pointer">
                        Profile
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild>
                      <Link href="/my-order" className="cursor-pointer">
                        My Order
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <p onClick={handleLogout} className="cursor-pointer">
                        Logout
                      </p>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              )}
            </div>    </div>
        </div>
      </MainContainer>
    </header>
  );
};

export default Navbar;
