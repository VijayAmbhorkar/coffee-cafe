import { Component } from '@angular/core';
import { Navbar } from "./components/navbar/navbar";
import { Hero } from "./components/hero/hero";
import { Packets } from "./components/packets/packets";
import { Menus } from "./components/menus/menus";
import { ClientsSays } from "./components/clients-says/clients-says";
import { ClientSaysImages } from "./components/client-says-images/client-says-images";
import { Supports } from "./components/supports/supports";
import { Footer } from "./components/footer/footer";
import { History } from "./components/history/history";
import { OurClients } from "./components/our-clients/our-clients";
import { Blogs } from "./components/blogs/blogs";
import { Services } from "./components/services/services";

@Component({
  selector: 'app-root',
  imports: [Navbar, Hero, Packets, Menus, ClientsSays, ClientSaysImages, Supports, Footer, History, OurClients, Blogs, Services],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {}
