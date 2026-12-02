"use client";

import React from "react";
import { GraduationCap, MapPin, Calendar } from "@gravity-ui/icons";
import NavbarHeader from "./NavbarHeader";

const Navbar = () => {
  return (
    <div>
      <header className="w-full border-b border-default-200 bg-primary text-primary-foreground">
        <main className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-3 sm:flex-row">
          {/* Welcome Text */}
          <aside className="flex items-center gap-2">
            <GraduationCap className="h-5 w-5" />

            <h1 className="text-sm font-semibold sm:text-base">
              Welcome To Our School
            </h1>
          </aside>

          {/* School Information */}
          <aside className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium sm:text-sm">
            <div className="flex items-center gap-2">
              <GraduationCap className="h-4 w-4" />
              <span>EIIN: 119489</span>
            </div>

            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              <span>Established: 1955</span>
            </div>

            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              <span>District: Bogura</span>
            </div>
          </aside>
        </main>
      </header>
      <NavbarHeader/>
    </div>
  );
};

export default Navbar;
