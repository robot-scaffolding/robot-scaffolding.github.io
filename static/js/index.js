(function () {
  "use strict";

  // Replaces the placeholder of every card with a non-empty data-youtube-id by the embedded video.
  function mountYouTubeEmbeds() {
    document.querySelectorAll("[data-youtube-id]").forEach(function (card) {
      var videoId = (card.dataset.youtubeId || "").trim();
      var slot = card.querySelector("[data-video-slot]");

      if (!videoId || !slot) {
        return;
      }

      var autoplay = card.dataset.autoplay === "true";
      var params = new URLSearchParams({
        rel: "0",
        playsinline: "1"
      });

      if (autoplay) {
        params.set("autoplay", "1");
        params.set("mute", "1");
        params.set("loop", "1");
        params.set("playlist", videoId);
      }

      var iframe = document.createElement("iframe");
      iframe.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(videoId) + "?" + params.toString();
      iframe.title = card.dataset.videoTitle || "Project video";
      iframe.loading = autoplay ? "eager" : "lazy";
      iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
      iframe.allowFullscreen = true;
      slot.replaceChildren(iframe);
    });
  }

  mountYouTubeEmbeds();
}());
