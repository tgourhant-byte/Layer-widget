(function() {
    // 1. CRÉATION DU STYLE CSS (pour que le widget soit beau et discret)
    const style = document.createElement('style');
    style.innerHTML = `
        #layer-widget-container {
            position: fixed;
            bottom: 20px;
            right: 20px;
            z-index: 999999;
            font-family: sans-serif;
            display: flex;
            align-items: center;
            background: #1a1a1a;
            color: #ffffff;
            padding: 10px 15px;
            border-radius: 30px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            transition: all 0.3s ease;
        }
        #layer-play-btn {
            background: none;
            border: none;
            color: white;
            cursor: pointer;
            font-size: 16px;
            margin-right: 10px;
            outline: none;
        }
        #layer-volume {
            width: 0px;
            opacity: 0;
            transition: all 0.3s ease;
            cursor: pointer;
        }
        #layer-widget-container:hover #layer-volume {
            width: 60px;
            opacity: 1;
        }
    `;
    document.head.appendChild(style);

    // 2. CRÉATION DE L'ÉLÉMENT HTML
    const widget = document.createElement('div');
    widget.id = 'layer-widget-container';
    widget.innerHTML = `
        <button id="layer-play-btn">▶ Sound On</button>
        <input type="range" id="layer-volume" min="0" max="1" step="0.1" value="0.5">
    `;
    document.body.appendChild(widget);

    // 3. CHARGEMENT DE LA MUSIQUE (Ici une musique d'ambiance calme libre de droits)
    const audio = new Audio('https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3');
    audio.loop = true;
    audio.volume = 0.5;

    // 4. LOGIQUE DU BOUTON PLAY/PAUSE
    const playBtn = document.getElementById('layer-play-btn');
    const volumeSlider = document.getElementById('layer-volume');

    playBtn.addEventListener('click', function() {
        if (audio.paused) {
            audio.play();
            playBtn.innerHTML = '❚❚ Pause';
        } else {
            audio.pause();
            playBtn.innerHTML = '▶ Sound On';
        }
    });

    volumeSlider.addEventListener('input', function(e) {
        audio.volume = e.target.value;
    });
})();