// Each video is its own variable in the file for its kind: long mixes in
// assorted_collection.ts, albums in album.ts and single songs in singles.ts.
// This file combines them into the collections the video picker shows.
// Any watch, youtu.be, embed, or live URL works.
import * as assorted from './assorted_collection';
import * as album from './album';
import * as single from './singles';

// Each video's tags place it in groups of the same name in the video picker.
export const videoTags = ['Assorted Collection', 'Jazz', 'Drum n Bass', 'Classical', 
  'Ambient Lounge', 'Psychedelic', 'Video Game OST', 'Hyperpop', 'Surf', 'Punk',
  'Indie', 'Folk', 'Rap', 'Jungle', 'Soul', 'Rock', 'Funk', 'Dream Pop', 'Heavy'] as const;

export type VideoTag = (typeof videoTags)[number];

export interface Video {
  video: string;
  title: string;
  // Who made it; empty for mixes of many artists
  artist: string;
  tags: VideoTag[];
}

export const backgroundMusic: Video[] = [
  assorted.arcticEggs,
  assorted.xboxLive,
  assorted.musicToHealBrainRot,
  assorted.smokeBreak,
  assorted.psLiquidDrumNBass,
  assorted.ambientChannel,
  assorted.sanctuaryOs,
  assorted.spaceLobby,
  assorted.emeraldParadise,
  assorted.hiddenGems,
  assorted.videoGameMusicToFloatAwayTo,
  assorted.hylicsChillMusic,
  assorted.catTrain,
  assorted.dinasourMusic,
  assorted.arcitcFoxMusic,
  assorted.seaCreatureMusic,
  assorted.summerJams,
  assorted.bestBeforeOctober10th,
  assorted.form,
  assorted.tripDreamWorld2
];

export const albums: Video[] = [
  album.moonageLobotomy,
  album.theMillennium,
  album.charlieBrownChristmas,
  album.happyCamper,
  album.crumbLocket,
  album.glowOn,
  album.alone,
  album.noNeedToArgue,
  album.photographsAndMemories,
  album.allTheLightAboveItToo,
  album.america,
  album.callMeIfYouGetLost,
  album.readingWritingAndArithemtic,
  album.submarine,
  album.fancyThat,
  album.ivyLeague,
  album.telefone,
  album.flowers,
  album.iGotHeaven,
  album.giveMeConvienceOrGiveMeDeath,
  album.dookie,
  album.rebelYell,
  album.cosmosFactory,
  album.marcosValle,
  album.bismillah,
  album.gato,
  album.bloom,
  album.craneKiss,
  album.heavenOrLasVegas,
  album.petGrief,
  album.oncleJazz,
  album.imaginalDisk,
  album.americasNextTopParty,
  album.gnx,
  album.meltMyEyez,
  album.meltMyEyez2,
  album.nellyville,
  album.reachin,
  album.twentyNinetyThree,
  album.noHands,
  album.flowerBoy,
  album.tenThousandGecs,
  album.worstGirlInAmerica,
  album.teeth,
  album.timeAndSpace,
  album.toxicity,
  album.waitingRoom,
  album.slipknot,
  album.meChamaDeGatoQueEuSouSua,
  album.sonicUnleashedOst,
  album.vholume,
  album.superLiminal
];

export const favorites: Video[] = [
  album.crumbLocket,
  album.theMillennium,
  album.callMeIfYouGetLost,
  album.alone,
  album.meChamaDeGatoQueEuSouSua,
  album.petGrief,
  album.photographsAndMemories,
  album.timeAndSpace,
];

export const fav_singles: Video[] = [
  single.milkweedButterfly,
  single.paranoia,
  single.tonight,
  single.heresWhereTheStoryEnds,
  single.speakingSonar,
  single.odeToMyFamily,
  single.haveYouHeard,
  single.breatheYeet,
  single.tvOff,
  single.notLikeUs,
  single.hotWindBlows,
  single.slaveToTheRhythm,
  single.flowerCalledNowhere,
  single.carino,
  single.beenIt,
  single.morseCode,
  single.electricFish,
  single.crossEyedAndPainless,
  single.windmillIsleNightAcidJazz,
  single.breathe,
  single.sleepingIn,
  single.yesterday,
  single.witchoo,
  single.rocky,
  single.tangerine,
  single.paradise,
  single.pleasedToMeetYou,
  single.prisonSong,
  single.cigaro,
  single.flashoutFreestyle,
];

// The first step of the video picker; each collection then groups its own videos by tag
export interface Collection {
  name: string;
  videos: Video[];
  // What one of its entries is called on its tile, e.g. "3 ALBUMS"
  unit: string;
  // Lists its videos straight away instead of grouping them by tag first
  flat?: boolean;
}

export const collections: Collection[] = [
  { name: 'Background Music', videos: backgroundMusic, unit: 'VIDEO' },
  { name: 'Albums', videos: albums, unit: 'ALBUM' },
  { name: 'Favorite Albums', videos: favorites, unit: 'ALBUM', flat: true },
  { name: 'Favorite Songs', videos: fav_singles, unit: 'SONG', flat: true }
];
