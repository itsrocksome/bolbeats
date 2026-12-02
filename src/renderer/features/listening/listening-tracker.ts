// BolBeats: counts listening time, songs, best-parts playlists and parts as they play. Imported once by app.tsx.
import { useMixPlayer } from '/@/renderer/features/best-parts/mix-player';
import { heardPart } from '/@/renderer/features/best-parts/store/taste.store';
import { counted, listened } from '/@/renderer/features/listening/listening.store';
import { usePlayerStoreBase } from '/@/renderer/store/player.store';
import { toast } from '/@/shared/components/toast/toast';
import { PlayerStatus } from '/@/shared/types/types';

const TICK = 15;
const TIP = 'bolbeats_tip_mark_key';

// A song counts once it has really played for a tick (restoring the queue at launch or a quick skip doesn't).
let lastCounted: string | undefined;
setInterval(() => {
    const player = usePlayerStoreBase.getState();
    const playing = player.player.status === PlayerStatus.PLAYING;
    if (playing || useMixPlayer.getState().status === 'playing') listened(TICK);
    const song = playing ? player.getCurrentSong() : undefined;
    if (song && song._uniqueId !== lastCounted) {
        lastCounted = song._uniqueId;
        counted('songs', song.id);
        // BolBeats: testers didn't find the B key (task T3), so the first song that plays explains it, once
        if (!localStorage.getItem(TIP)) {
            localStorage.setItem(TIP, '1');
            toast.info({
                message:
                    'Press B where your favourite part starts and again where it ends to save it as a best part.',
                title: 'Tip: save the part you love',
            });
        }
    }
}, TICK * 1000);

useMixPlayer.subscribe((s, prev) => {
    if (s.preview) return;
    if (s.status === 'playing' && prev.status === 'loading' && s.mixId) counted('mixes', s.mixId);
    if (s.status !== 'idle' && s.index >= 0 && s.index !== prev.index)
        counted('parts', s.partIds[s.index]);
    // BolBeats: the mix moved on by itself, so the part before was heard to the end (it teaches your taste)
    if (s.status === 'playing' && s.partIds === prev.partIds && s.index === prev.index + 1)
        heardPart(prev.partIds[prev.index]);
});
