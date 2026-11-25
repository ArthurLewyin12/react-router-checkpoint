# React Router Checkpoint - Ciné-club

This is my React Router checkpoint (Front End Development - React Router). I took the movie app from my React Hooks checkpoint (Ciné-club) and added React Router to have a page for each movie.

## What's new

- each movie now has a `trailerURL` (an embed link for the video) and a `videoType` to say if it's a trailer, some scenes or the full film. The `description` was already there.
- I installed `react-router-dom` and wrapped `App` in a `BrowserRouter` (in `index.js`)
- `App` has 3 routes:
  - `/`: the home page with the list, the filters and the form (`pages/Home.js`)
  - `/movies/:id`: the page of one movie (`pages/MovieDetails.js`)
  - `*`: a "page not found" for any other address (`pages/NotFound.js`)
- the whole `MovieCard` is a `Link` to `/movies/{id}`, so clicking on a movie opens its page
- `MovieDetails` gets the `id` from the address with `useParams`, finds the movie in the list and shows its poster, title, year, rating, description and the video in an `iframe`. If the id doesn't match any movie, it says so.
- on the movie page, the "Back to the movies" link (a `Link` to `/`) goes back to the home page
- the form to add a movie has a new field for the trailer embed link

The list of movies and the filters are in the state of `App` and not in the home page. Like this, a movie you added is still there, and your search is kept when you open a movie and come back.

## The videos

All the videos come from Wikimedia Commons and are in the public domain. I used the embed player of Commons (`?embedplayer=yes`):

- The Kid: [some scenes of the film](https://commons.wikimedia.org/wiki/File:The_Kid_scenes.ogv)
- The Cabinet of Dr. Caligari: [the full film](https://commons.wikimedia.org/wiki/File:The_Cabinet_of_Dr._Caligari_(1920).webm)
- Sherlock Jr.: [the full film](https://commons.wikimedia.org/wiki/File:Sherlock_Jr._(1924).webm)
- The General: [a short selection of scenes](https://commons.wikimedia.org/wiki/File:The_General_(1926)_-_short_video_selection.ogv)
- His Girl Friday: [the trailer](https://commons.wikimedia.org/wiki/File:His_Girl_Friday_(1940)_by_Howard_Hawks,_trailer.webm)
- Charade: [the full film](https://commons.wikimedia.org/wiki/File:Charade_(1963).webm)

There is no real trailer on Commons for some of these movies, so for them I put scenes or the full film, and the page says which one it is.

## The posters

The posters also come from Wikimedia Commons and are in the public domain:

- [The Kid (1921)](https://commons.wikimedia.org/wiki/File:The_Kid_(1921)_poster.jpg)
- [The Cabinet of Dr. Caligari (1920)](https://commons.wikimedia.org/wiki/File:Das_Cabinet_des_Dr._Caligari.JPG)
- [Sherlock Jr. (1924)](https://commons.wikimedia.org/wiki/File:Sherlock_jr_poster.jpg)
- [The General (1926)](https://commons.wikimedia.org/wiki/File:The_General_(1926)_-_Movie_Poster_2.png)
- [His Girl Friday (1940)](https://commons.wikimedia.org/wiki/File:His_Girl_Friday_(1940_poster)_crop.jpg)
- [Charade (1963)](https://commons.wikimedia.org/wiki/File:Charade_(1963_poster).jpg)

## Design

- fonts from Google Fonts: Bodoni Moda for the titles and Work Sans for the text
- a cream paper background, black text and a dark red for the stars and the hover
- icons from Iconsax (`iconsax-reactjs`): search, star, add and the arrow of the back link

## How to run it

```bash
npm install
npm start
```

Then open http://localhost:3000 in the browser.
