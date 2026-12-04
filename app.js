/* Muzik — library, player & downloads */
(function () {
  "use strict";

  /* ================= DATA ================= */
  var TRACKS = [
    { id: 1,  title: "Neon Horizons",     artist: "Aria Vale",       genre: "Electronic", duration: 372, url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",  cover: "https://picsum.photos/seed/muzik1/600/600" },
    { id: 2,  title: "Midnight Drive",    artist: "KAIRO",           genre: "Synthwave",  duration: 348, url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",  cover: "https://picsum.photos/seed/muzik2/600/600" },
    { id: 3,  title: "Golden Hour",       artist: "Luna Waves",      genre: "Chill",      duration: 365, url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",  cover: "https://picsum.photos/seed/muzik3/600/600" },
    { id: 4,  title: "Echoes in the Rain",artist: "The Wanderers",   genre: "Indie",      duration: 332, url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",  cover: "https://picsum.photos/seed/muzik4/600/600" },
    { id: 5,  title: "Pulse",             artist: "NOVA",            genre: "Dance",      duration: 380, url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",  cover: "https://picsum.photos/seed/muzik5/600/600" },
    { id: 6,  title: "Silent Stars",      artist: "Celeste",         genre: "Ambient",    duration: 315, url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3",  cover: "https://picsum.photos/seed/muzik6/600/600" },
    { id: 7,  title: "Fire & Ice",        artist: "Blaze Theory",    genre: "Rock",       duration: 404, url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3",  cover: "https://picsum.photos/seed/muzik7/600/600" },
    { id: 8,  title: "Ocean Breeze",      artist: "Marina Blue",     genre: "Pop",        duration: 357, url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3",  cover: "https://picsum.photos/seed/muzik8/600/600" },
    { id: 9,  title: "City Lights",       artist: "Metro Soul",      genre: "Hip-Hop",    duration: 368, url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3",  cover: "https://picsum.photos/seed/muzik9/600/600" },
    { id: 10, title: "Desert Rose",       artist: "Sahara Nights",   genre: "World",      duration: 341, url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3", cover: "https://picsum.photos/seed/muzik10/600/600" },
    { id: 11, title: "Gravity",           artist: "Orbit Nine",      genre: "Electronic", duration: 393, url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3", cover: "https://picsum.photos/seed/muzik11/600/600" },
    { id: 12, title: "Velvet Sky",        artist: "Aurora Lane",     genre: "R&B",        duration: 326, url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3", cover: "https://picsum.photos/seed/muzik12/600/600" },
    { id: 13, title: "Thunder Road",      artist: "Iron Highway",    genre: "Rock",       duration: 411, url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-13.mp3", cover: "https://picsum.photos/seed/muzik13/600/600" },
    { id: 14, title: "Paper Planes",      artist: "Skyline Kids",    genre: "Pop",        duration: 319, url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-14.mp3", cover: "https://picsum.photos/seed/muzik14/600/600" },
    { id: 15, title: "Deep Blue",         artist: "Abyssal",         genre: "Ambient",    duration: 422, url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-15.mp3", cover: "https://picsum.photos/seed/muzik15/600/600" },
    { id: 16, title: "Sunrise Avenue",    artist: "Morning Club",    genre: "Chill",      duration: 377, url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-16.mp3", cover: "https://picsum.photos/seed/muzik16/600/600" }
  ];

  /* ================= HELPERS ================= */
  function $(id) { return document.getElementById(id); }
  function fmtTime(sec) {
    if (!isFinite(sec) || sec < 0) sec = 0;
    var m = Math.floor(sec / 60), s = Math.floor(sec % 60);
    return m + ":" + (s < 10 ? "0" : "") + s;
  }
  function fmtTotal(sec) {
    var h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60);
    return h > 0 ? h + "h " + m + "m" : m + " min";
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function fileName(track) {
    return track.artist + " - " + track.title + ".mp3";
  }
  function saveBlob(blob, filename) {
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url; a.download = filename;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
  }
  function triggerDirectDownload(url, filename) {
    var a = document.createElement("a");
    a.href = url; a.download = filename; a.target = "_blank"; a.rel = "noopener";
    document.body.appendChild(a); a.click(); a.remove();
  }

  var toastTimer = null;
  function toast(msg) {
    var el = $("toast");
    el.textContent = msg; el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove("show"); }, 3200);
  }

  /* ================= STATE ================= */
  var state = {
    queue: TRACKS.slice(),       // current play queue (filtered+sorted)
    currentId: null,
    shuffle: false,
    repeat: false,
    genre: "All",
    search: "",
    sort: "default",
    view: "grid",
    favOnly: false,
    favorites: new Set(JSON.parse(localStorage.getItem("muzik_favs") || "[]")),
    volume: parseFloat(localStorage.getItem("muzik_vol") || "0.8")
  };

  var audio = $("audio");
  audio.volume = state.volume;
  $("volume").value = Math.round(state.volume * 100);

  /* ================= FILTER / SORT ================= */
  function getVisible() {
    var list = TRACKS.filter(function (t) {
      if (state.genre !== "All" && t.genre !== state.genre) return false;
      if (state.favOnly && !state.favorites.has(t.id)) return false;
      if (state.search) {
        var q = state.search.toLowerCase();
        if ((t.title + " " + t.artist + " " + t.genre).toLowerCase().indexOf(q) === -1) return false;
      }
      return true;
    });
    if (state.sort === "title") list.sort(function (a, b) { return a.title.localeCompare(b.title); });
    else if (state.sort === "artist") list.sort(function (a, b) { return a.artist.localeCompare(b.artist); });
    else if (state.sort === "duration-desc") list.sort(function (a, b) { return b.duration - a.duration; });
    else if (state.sort === "duration-asc") list.sort(function (a, b) { return a.duration - b.duration; });
    return list;
  }

  /* ================= RENDER ================= */
  function renderGenres() {
    var genres = ["All"].concat(TRACKS.map(function (t) { return t.genre; }).filter(function (v, i, a) { return a.indexOf(v) === i; }).sort());
    var row = $("genreRow");
    row.innerHTML = genres.map(function (g) {
      return '<button class="genre-chip' + (g === state.genre ? " active" : "") + '" data-genre="' + esc(g) + '">' + esc(g) + "</button>";
    }).join("");
    row.querySelectorAll(".genre-chip").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.genre = btn.getAttribute("data-genre");
        renderGenres(); renderLibrary();
      });
    });
  }

  function renderLibrary() {
    var list = getVisible();
    state.queue = list.slice();
    var grid = $("trackGrid");
    grid.className = "track-grid" + (state.view === "list" ? " list-view" : "");
    $("emptyState").hidden = list.length > 0;
    $("resultInfo").textContent = list.length === TRACKS.length
      ? "Showing all " + TRACKS.length + " tracks"
      : "Showing " + list.length + " of " + TRACKS.length + " tracks";

    grid.innerHTML = list.map(function (t, i) {
      var isPlaying = t.id === state.currentId && !audio.paused;
      var isCurrent = t.id === state.currentId;
      var faved = state.favorites.has(t.id);
      return '' +
      '<article class="track-card' + (isCurrent ? " playing" : "") + '" data-id="' + t.id + '">' +
        '<div class="track-cover">' +
          '<img src="' + t.cover + '" alt="' + esc(t.title) + ' cover" loading="lazy" />' +
          '<span class="track-index">#' + (i + 1) + '</span>' +
          '<span class="track-genre">' + esc(t.genre) + '</span>' +
          '<div class="cover-overlay"><button class="play-overlay" data-action="play" title="Play ' + esc(t.title) + '">' + (isPlaying ? "⏸" : "▶") + '</button></div>' +
        '</div>' +
        '<div class="track-body">' +
          '<div class="track-info">' +
            '<div class="track-title">' + esc(t.title) + '</div>' +
            '<div class="track-artist">' + esc(t.artist) + '</div>' +
            '<div class="track-meta"><span>⏱ ' + fmtTime(t.duration) + '</span><span>• MP3</span></div>' +
          '</div>' +
          '<div class="track-actions">' +
            '<button class="action-btn action-play" data-action="play">' + (isPlaying ? "⏸ Pause" : "▶ Play") + '</button>' +
            '<button class="action-btn action-download" data-action="download" title="Download ' + esc(t.title) + '">⬇️ MP3</button>' +
            '<button class="action-btn action-fav' + (faved ? " faved" : "") + '" data-action="fav" title="Favorite">' + (faved ? "♥" : "♡") + '</button>' +
          '</div>' +
        '</div>' +
      '</article>';
    }).join("");

    grid.querySelectorAll(".track-card").forEach(function (card) {
      var id = parseInt(card.getAttribute("data-id"), 10);
      card.querySelectorAll("[data-action]").forEach(function (btn) {
        btn.addEventListener("click", function (e) {
          e.stopPropagation();
          var action = btn.getAttribute("data-action");
          if (action === "play") toggleTrack(id);
          else if (action === "download") downloadTrack(id, btn);
          else if (action === "fav") toggleFav(id);
        });
      });
      card.querySelector(".track-cover").addEventListener("click", function () { toggleTrack(id); });
    });

    renderQueue();
    updateFavUI();
  }

  function renderQueue() {
    var el = $("queueList");
    if (!state.queue.length) { el.innerHTML = '<p style="padding:1rem;color:var(--muted)">Queue is empty.</p>'; return; }
    el.innerHTML = state.queue.map(function (t) {
      return '<div class="queue-item' + (t.id === state.currentId ? " current" : "") + '" data-id="' + t.id + '">' +
        '<img src="' + t.cover + '" alt="" />' +
        '<div class="q-meta"><strong>' + esc(t.title) + '</strong><small>' + esc(t.artist) + " • " + fmtTime(t.duration) + '</small></div>' +
        '<button class="q-dl" data-dl="' + t.id + '" title="Download">⬇️</button>' +
      '</div>';
    }).join("");
    el.querySelectorAll(".queue-item").forEach(function (item) {
      item.addEventListener("click", function (e) {
        if (e.target.closest("[data-dl]")) return;
        playTrack(parseInt(item.getAttribute("data-id"), 10));
      });
    });
    el.querySelectorAll("[data-dl]").forEach(function (btn) {
      btn.addEventListener("click", function (e) {
        e.stopPropagation();
        downloadTrack(parseInt(btn.getAttribute("data-dl"), 10), btn);
      });
    });
  }

  function updateFavUI() {
    $("favCount").textContent = state.favorites.size;
    var cur = TRACKS.find(function (t) { return t.id === state.currentId; });
    var btn = $("playerFav");
    if (cur && state.favorites.has(cur.id)) { btn.textContent = "♥"; btn.classList.add("faved"); }
    else { btn.textContent = "♡"; btn.classList.remove("faved"); }
  }

  /* ================= PLAYER ================= */
  function currentTrack() { return TRACKS.find(function (t) { return t.id === state.currentId; }) || null; }
  function queueIndex() { return state.queue.findIndex(function (t) { return t.id === state.currentId; }); }

  function playTrack(id) {
    var t = TRACKS.find(function (x) { return x.id === id; });
    if (!t) return;
    state.currentId = id;
    audio.src = t.url;
    audio.play().catch(function () { toast("Tap play again to start audio"); });
    $("playerCover").src = t.cover;
    $("playerTitle").textContent = t.title;
    $("playerArtist").textContent = t.artist + " • " + t.genre;
    $("heroNowTitle").textContent = t.title;
    $("heroNowSub").textContent = t.artist + " • " + t.genre;
    updatePlayBtn(); renderLibrary(); updateFavUI();
  }

  function toggleTrack(id) {
    if (state.currentId === id) {
      if (audio.paused) audio.play().catch(function () {}); else audio.pause();
      updatePlayBtn(); renderLibrary();
    } else {
      playTrack(id);
    }
  }

  function playNext(auto) {
    if (!state.queue.length) return;
    var idx = queueIndex();
    if (state.shuffle && !auto) {
      var r = Math.floor(Math.random() * state.queue.length);
      playTrack(state.queue[r].id); return;
    }
    var next = state.queue[(idx + 1) % state.queue.length];
    playTrack(next.id);
  }
  function playPrev() {
    if (!state.queue.length) return;
    if (audio.currentTime > 3) { audio.currentTime = 0; return; }
    var idx = queueIndex();
    var prev = state.queue[(idx - 1 + state.queue.length) % state.queue.length];
    playTrack(prev.id);
  }

  function updatePlayBtn() {
    $("playBtn").textContent = audio.paused ? "▶" : "⏸";
  }

  audio.addEventListener("play", function () { updatePlayBtn(); renderLibrary(); });
  audio.addEventListener("pause", function () { updatePlayBtn(); renderLibrary(); });
  audio.addEventListener("ended", function () {
    if (state.repeat) { audio.currentTime = 0; audio.play().catch(function () {}); }
    else playNext(true);
  });
  audio.addEventListener("timeupdate", function () {
    var d = audio.duration || 0;
    $("progress").value = d ? Math.round((audio.currentTime / d) * 1000) : 0;
    $("currentTime").textContent = fmtTime(audio.currentTime);
    $("duration").textContent = fmtTime(d);
  });
  audio.addEventListener("loadedmetadata", function () {
    $("duration").textContent = fmtTime(audio.duration);
  });
  audio.addEventListener("error", function () {
    if (state.currentId) toast("Could not load audio. Check your connection and try again.");
  });

  $("playBtn").addEventListener("click", function () {
    if (!state.currentId) {
      if (state.queue.length) playTrack(state.queue[0].id);
      return;
    }
    if (audio.paused) audio.play().catch(function () {}); else audio.pause();
  });
  $("nextBtn").addEventListener("click", function () { playNext(false); });
  $("prevBtn").addEventListener("click", playPrev);
  $("shuffleBtn").addEventListener("click", function () {
    state.shuffle = !state.shuffle;
    this.classList.toggle("active", state.shuffle);
    toast(state.shuffle ? "Shuffle on" : "Shuffle off");
  });
  $("repeatBtn").addEventListener("click", function () {
    state.repeat = !state.repeat;
    this.classList.toggle("active", state.repeat);
    toast(state.repeat ? "Repeat on" : "Repeat off");
  });
  $("progress").addEventListener("input", function () {
    if (audio.duration) audio.currentTime = (this.value / 1000) * audio.duration;
  });
  $("volume").addEventListener("input", function () {
    audio.volume = this.value / 100;
    localStorage.setItem("muzik_vol", String(audio.volume));
  });
  $("playerFav").addEventListener("click", function () {
    if (state.currentId) toggleFav(state.currentId);
  });
  $("playerDownload").addEventListener("click", function () {
    if (!state.currentId) { toast("Play a song first, then download it"); return; }
    downloadTrack(state.currentId, this);
  });

  function toggleFav(id) {
    if (state.favorites.has(id)) state.favorites.delete(id);
    else state.favorites.add(id);
    localStorage.setItem("muzik_favs", JSON.stringify(Array.from(state.favorites)));
    renderLibrary(); updateFavUI();
  }

  /* ================= DOWNLOADS ================= */
  function setBtnLoading(btn, loading, label) {
    if (!btn) return;
    if (loading) { btn.dataset.orig = btn.innerHTML; btn.innerHTML = "⏳ " + (label || "Downloading…"); btn.disabled = true; }
    else if (btn.dataset.orig) { btn.innerHTML = btn.dataset.orig; btn.disabled = false; }
  }

  function downloadTrack(id, btn) {
    var t = TRACKS.find(function (x) { return x.id === id; });
    if (!t) return;
    setBtnLoading(btn, true, "Saving…");
    toast("Downloading: " + t.title + " — " + t.artist);
    // 1) Server proxy (works on local server + Vercel, guarantees a real download)
    fetch("/api/download?id=" + t.id)
      .then(function (r) {
        if (!r.ok) throw new Error("proxy failed");
        return r.blob();
      })
      .then(function (blob) {
        if (blob.size < 1000) throw new Error("too small");
        saveBlob(blob, fileName(t));
        toast("✅ Downloaded: " + fileName(t));
        setBtnLoading(btn, false);
      })
      .catch(function () {
        // 2) Direct fetch from the music host
        fetch(t.url)
          .then(function (r) {
            if (!r.ok) throw new Error("direct failed");
            return r.blob();
          })
          .then(function (blob) {
            saveBlob(blob, fileName(t));
            toast("✅ Downloaded: " + fileName(t));
            setBtnLoading(btn, false);
          })
          .catch(function () {
            // 3) Last resort: open the file in a new tab (right-click → Save as)
            triggerDirectDownload(t.url, fileName(t));
            toast("Opened " + t.title + " — use “Save as” to keep the file");
            setBtnLoading(btn, false);
          });
      });
  }

  /* ---- Download ALL (ZIP) ---- */
  var dlAbort = null;
  function openDlModal() { $("downloadModal").hidden = false; $("dlDone").hidden = true; $("dlCancel").hidden = false; setDlProgress(0, "Preparing your ZIP file with all " + TRACKS.length + " tracks."); }
  function closeDlModal() { $("downloadModal").hidden = true; }
  function setDlProgress(pct, msg) {
    $("dlProgress").style.width = pct + "%";
    $("dlPercent").textContent = Math.round(pct) + "%";
    if (msg) $("dlSub").textContent = msg;
  }

  function downloadAll() {
    openDlModal();
    toast("Preparing full-library ZIP…");
    dlAbort = new AbortController();
    var signal = dlAbort.signal;

    // 1) Server endpoint (local Node server or Vercel function) — most reliable
    fetch("/api/download-all", { signal: signal })
      .then(function (r) {
        if (!r.ok) throw new Error("server zip failed");
        var total = parseInt(r.headers.get("Content-Length") || "0", 10);
        var received = 0;
        var reader = r.body.getReader();
        var chunks = [];
        function pump() {
          return reader.read().then(function (res) {
            if (res.done) return new Blob(chunks, { type: "application/zip" });
            chunks.push(res.value);
            received += res.value.length;
            if (total > 0) setDlProgress((received / total) * 100, "Downloading all music… " + Math.round(received / 1048576) + " MB of " + Math.round(total / 1048576) + " MB");
            else setDlProgress(Math.min(90, received / 100000), "Downloading all music… " + Math.round(received / 1048576) + " MB");
            return pump();
          });
        }
        return pump();
      })
      .then(function (blob) {
        if (blob.size < 1000) throw new Error("zip too small");
        saveBlob(blob, "muzik-all-music.zip");
        setDlProgress(100, "Done! Your ZIP with all " + TRACKS.length + " songs is downloading.");
        $("dlDone").hidden = false; $("dlCancel").hidden = true;
        toast("✅ Full library downloaded as ZIP");
      })
      .catch(function (err) {
        if (err && err.name === "AbortError") { setDlProgress(0, "Cancelled."); return; }
        // 2) Fallback: build the ZIP in the browser with JSZip (for static hosting)
        setDlProgress(5, "Server unavailable — building ZIP in your browser…");
        buildZipInBrowser(signal)
          .then(function (blob) {
            saveBlob(blob, "muzik-all-music.zip");
            setDlProgress(100, "Done! Your ZIP with all " + TRACKS.length + " songs is downloading.");
            $("dlDone").hidden = false; $("dlCancel").hidden = true;
            toast("✅ Full library downloaded as ZIP");
          })
          .catch(function (e2) {
            if (e2 && e2.name === "AbortError") { setDlProgress(0, "Cancelled."); return; }
            setDlProgress(0, "Could not build the ZIP. Downloading songs one by one instead…");
            toast("Downloading songs individually…");
            TRACKS.forEach(function (t, i) {
              setTimeout(function () { triggerDirectDownload(t.url, fileName(t)); }, i * 600);
            });
            $("dlDone").hidden = false; $("dlCancel").hidden = true;
          });
      });
  }

  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      var s = document.createElement("script");
      s.src = src; s.onload = resolve; s.onerror = reject;
      document.head.appendChild(s);
    });
  }

  function buildZipInBrowser(signal) {
    return loadScript("https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js")
      .then(function () {
        if (typeof JSZip === "undefined") throw new Error("JSZip missing");
        var zip = new JSZip();
        var folder = zip.folder("muzik-all-music");
        var playlist = "Muzik — All Music Playlist\n" + "=".repeat(28) + "\n\n" +
          TRACKS.map(function (t, i) { return (i + 1) + ". " + t.artist + " - " + t.title + " (" + t.genre + ")"; }).join("\n") + "\n";
        folder.file("playlist.txt", playlist);
        var chain = Promise.resolve();
        TRACKS.forEach(function (t, i) {
          chain = chain.then(function () {
            if (signal && signal.aborted) throw new DOMException("Aborted", "AbortError");
            setDlProgress(5 + (i / TRACKS.length) * 80, "Fetching " + (i + 1) + "/" + TRACKS.length + ": " + t.title + "…");
            return fetch(t.url, { signal: signal }).then(function (r) {
              if (!r.ok) throw new Error("fetch failed");
              return r.blob();
            }).then(function (blob) { folder.file(fileName(t), blob); });
          });
        });
        return chain.then(function () {
          setDlProgress(90, "Packing ZIP…");
          return zip.generateAsync({ type: "blob", compression: "STORE" });
        });
      });
  }

  $("dlCancel").addEventListener("click", function () {
    if (dlAbort) dlAbort.abort();
    closeDlModal();
  });
  $("dlDone").addEventListener("click", closeDlModal);
  $("downloadModal").addEventListener("click", function (e) { if (e.target === this) closeDlModal(); });

  ["navDownloadAll", "mobileDownloadAll", "heroDownloadAll", "toolbarDownloadAll", "bannerDownloadAll"].forEach(function (id) {
    var el = $(id);
    if (el) el.addEventListener("click", downloadAll);
  });

  /* ================= SEARCH / FILTER UI ================= */
  function syncSearch(val) {
    state.search = val.trim();
    $("searchInput").value = val;
    $("navSearch").value = val;
    $("clearSearch").hidden = !val;
    renderLibrary();
  }
  $("searchInput").addEventListener("input", function () { syncSearch(this.value); });
  $("navSearch").addEventListener("input", function () { syncSearch(this.value); });
  $("clearSearch").addEventListener("click", function () { syncSearch(""); });
  $("sortSelect").addEventListener("change", function () { state.sort = this.value; renderLibrary(); });
  $("favOnly").addEventListener("change", function () { state.favOnly = this.checked; renderLibrary(); });
  $("resetFilters").addEventListener("click", function () {
    state.genre = "All"; state.search = ""; state.favOnly = false; state.sort = "default";
    $("favOnly").checked = false; $("sortSelect").value = "default"; syncSearch("");
    renderGenres(); renderLibrary();
  });
  $("gridViewBtn").addEventListener("click", function () {
    state.view = "grid"; this.classList.add("active"); $("listViewBtn").classList.remove("active"); renderLibrary();
  });
  $("listViewBtn").addEventListener("click", function () {
    state.view = "list"; this.classList.add("active"); $("gridViewBtn").classList.remove("active"); renderLibrary();
  });

  function playAll() {
    var list = getVisible();
    if (!list.length) { toast("No songs to play — check your filters"); return; }
    playTrack(list[0].id);
    document.getElementById("library").scrollIntoView({ behavior: "smooth", block: "start" });
  }
  $("heroPlayAll").addEventListener("click", playAll);
  $("toolbarPlayAll").addEventListener("click", playAll);

  /* ================= QUEUE / MENU ================= */
  function setQueueOpen(open) {
    $("queuePanel").classList.toggle("open", open);
    $("overlay").classList.toggle("show", open);
    $("queuePanel").setAttribute("aria-hidden", String(!open));
  }
  $("queueBtn").addEventListener("click", function () { setQueueOpen(true); });
  $("queueClose").addEventListener("click", function () { setQueueOpen(false); });
  $("overlay").addEventListener("click", function () { setQueueOpen(false); });

  $("hamburger").addEventListener("click", function () {
    var m = $("mobileMenu");
    var open = m.classList.toggle("open");
    this.setAttribute("aria-expanded", String(open));
  });
  document.querySelectorAll(".mobile-menu a").forEach(function (a) {
    a.addEventListener("click", function () { $("mobileMenu").classList.remove("open"); });
  });

  /* Keyboard shortcuts */
  document.addEventListener("keydown", function (e) {
    var tag = (e.target.tagName || "").toLowerCase();
    if (tag === "input" || tag === "select" || tag === "textarea") return;
    if (e.code === "Space") {
      e.preventDefault();
      if (!state.currentId && state.queue.length) playTrack(state.queue[0].id);
      else if (audio.paused) audio.play().catch(function () {}); else audio.pause();
    } else if (e.key === "ArrowRight") playNext(false);
    else if (e.key === "ArrowLeft") playPrev();
    else if (e.key === "Escape") { setQueueOpen(false); closeDlModal(); }
  });

  /* ================= INIT ================= */
  (function init() {
    var totalSec = TRACKS.reduce(function (s, t) { return s + t.duration; }, 0);
    var genres = TRACKS.map(function (t) { return t.genre; }).filter(function (v, i, a) { return a.indexOf(v) === i; });
    $("statTracks").textContent = TRACKS.length;
    $("statDuration").textContent = fmtTotal(totalSec);
    $("statGenres").textContent = genres.length;
    $("footerInfo").textContent = TRACKS.length + " tracks • " + fmtTotal(totalSec) + " • MP3 • No sign-up needed";
    renderGenres();
    renderLibrary();
    updateFavUI();
  })();
})();
