const fs = require("node:fs/promises");
const bytes = require("bytes");

const { getConfig, getSongData, generateGdlvl } = require("./utils.js");


const VERSION = "1.0.0";
const GRID_SPACE = 30;


async function convert() {
  const config = await getConfig();
  const chartDifficulty = config.fnf_settings.chart_difficulty;
  
  const fnf = await getSongData();
  
  const events = fnf.chart.events;
  const notes = fnf.chart.notes[chartDifficulty];

  
  
  const mappedNotes = [
    { name: "left", objId: 3812, yPos: 165, dir: -180, color: { h: -59, s: 1.00, b: 1.00 } },
    { name: "down", objId: 3812, yPos: 135, dir: 90, color: { h: 180, s: 1.00, b: 1.00 } },
    { name: "up", objId: 3812, yPos: 105, dir: -90, color: { h: 131, s: 1.00, b: 1.00 } },
    { name: "right", objId: 3812, yPos: 75, dir: 0, color: { h: 0, s: 1.00, b: 1.00 } }
  ];


  /*
    This part of the code below exists but isn't used yet...
    This will be for when/if I add a grid
  */
  
  let gridColor1;
  let gridColor2;
  switch (config.gd_settings.grid_theme ?? "light") {
    case "light":
      gridColor1 = {
        h: 0,
        s: 1.00,
        b: 1.00
      };

      gridColor2 = {
        h: -139,
        s: 0.12,
        b: 1.00
      };

      break;

      
    case "dark":
      gridColor1 = {
        h: 0,
        s: 1.00,
        b: 0.12
      };

      gridColor2 = {
        h: 0,
        s: 1.00,
        b: 0.18
      };

      break;

      
    default:
      gridColor1 = {
        h: 0,
        s: 1.00,
        b: 1.00
      };

      gridColor2 = {
        h: -139,
        s: 0.12,
        b: 1.00
      };

      break;
  }

  let gd = "kS38,1_101_2_101_3_101_11_255_12_255_13_255_4_-1_6_1000_7_1_15_1_18_0_8_1|1_45_2_45_3_45_11_255_12_255_13_255_4_-1_6_1001_7_1_15_1_18_0_8_1|1_0_2_102_3_255_11_255_12_255_13_255_4_-1_6_1009_7_1_15_1_18_0_8_1|1_255_2_255_3_255_11_255_12_255_13_255_4_-1_6_1002_5_1_7_1_15_1_18_0_8_1|1_40_2_125_3_255_11_255_12_255_13_255_4_-1_6_1013_7_1_15_1_18_0_8_1|1_40_2_125_3_255_11_255_12_255_13_255_4_-1_6_1014_7_1_15_1_18_0_8_1|1_125_2_255_3_0_11_255_12_255_13_255_4_-1_6_1005_5_1_7_1_15_1_18_0_8_1|1_0_2_255_3_255_11_255_12_255_13_255_4_-1_6_1006_5_1_7_1_15_1_18_0_8_1|,kA13,0,kA15,0,kA16,0,kA14,,kA6,0,kA7,0,kA25,0,kA17,0,kA18,0,kS39,0,kA2,0,kA3,0,kA8,0,kA4,0,kA9,0,kA10,0,kA22,0,kA23,0,kA24,0,kA27,1,kA40,1,kA57,1,kA58,1,kA48,1,kA41,1,kA42,1,kA63,0,kA29,0,kA31,1,kA32,1,kA36,0,kA43,0,kA44,0,kA45,1,kA46,0,kA47,0,kA33,1,kA34,1,kA35,0,kA37,1,kA38,1,kA39,1,kA19,0,kA26,0,kA20,0,kA21,0,kA49,0,kA50,0,kA51,0,kA52,0,kA53,,kA54,0,,,,,,,kA11,0;1,914,2,105,3,195.75,155,1,128,0.4,129,0.4,41,1,43,-125a0.5a1a1a0,31,U29uZyBOYW1l;1,914,2,105,3,183.75,155,2,128,0.4,129,0.4,31,[SONG NAME];1,914,2,105,3,165.75,155,1,128,0.4,129,0.4,41,1,43,-125a0.5a1a1a0,31,U29uZyBBcnRpc3Q=;1,914,2,105,3,153.75,155,2,128,0.4,129,0.4,31,[SONG ARTIST];1,914,2,105,3,135.75,155,1,128,0.4,129,0.4,41,1,43,-125a0.5a1a1a0,31,U29uZyBDaGFydGVy;1,914,2,105,3,123.75,155,2,128,0.4,129,0.4,31,[SONG CHARTER];1,914,2,105,3,105.75,155,1,128,0.4,129,0.4,41,1,43,-125a0.5a1a1a0,31,U29uZyBEaWZmaWN1bHR5;1,914,2,105,3,93.75,155,2,128,0.4,129,0.4,31,[SONG DIFFICULTY];1,914,2,105,3,75.75,155,1,128,0.4,129,0.4,41,1,43,-125a0.5a1a1a0,31,U29uZyBCUE0=;1,914,2,105,3,63.75,155,2,128,0.4,129,0.4,31,[SONG BPM];1,914,2,105,3,45.75,155,1,128,0.4,129,0.4,41,1,43,-125a0.5a1a1a0,31,SW5mbw==;1,914,2,105,3,33.75,155,2,128,0.4,129,0.4,31,[TOOL NAME];1,914,2,105,3,21.75,155,2,128,0.4,129,0.4,31,[TOOL VERSION];";
  
  function gdReplace(str1, str2) {
    gd = gd.replaceAll(str1, Buffer.from(str2).toString("base64"));
  }

  gdReplace("[SONG NAME]", fnf.metadata.songName);
  gdReplace("[SONG ARTIST]", fnf.metadata.artist);
  gdReplace("[SONG CHARTER]", fnf.metadata.charter);
  gdReplace("[SONG DIFFICULTY]", chartDifficulty);
  gdReplace("[SONG BPM]", fnf.metadata.timeChanges[0].bpm.toLocaleString());
  gdReplace("[TOOL NAME]", "FNF2GD");
  gdReplace("[TOOL VERSION]", `ver. ${VERSION}`);
  

  function calculateXPos(noteTime, bpm) {
    const noteTimeDiv = (noteTime / 1000);
    const bpmCalc = ((bpm / 60) * 4);
    
    return Math.round((noteTimeDiv * (bpmCalc * GRID_SPACE)) + 255);
  }
  
  notes.forEach(note => {
    const obj = mappedNotes[note.d % 4];

    const calcXPos = calculateXPos(note.t, fnf.metadata.timeChanges[0].bpm);
    
    const objStr = `1,${obj.objId},2,${calcXPos},3,${obj.yPos},6,${obj.dir},20,${note.d > 3 ? 2 : 1},32,1.5,41,1,43,${obj.color.h}a${obj.color.s}a${obj.color.b}a1a0;`;
    gd += objStr;

    if (note.l > 0) { // sustain note thing
      let calcXPosSustain = calcXPos;

      const scaleX = note.l / 500 * 3.8;
      const offsetX = ((GRID_SPACE * (scaleX - 1)) / 2);

      calcXPosSustain += offsetX;

      const sustainObjStr = `1,${1756},2,${calcXPosSustain + 15},3,${obj.yPos},6,${-90},20,${note.d > 3 ? 1 : 2},32,1.5,41,1,43,${obj.color.h}a${obj.color.s}a${obj.color.b}a1a0,129,${scaleX};`;
      gd += sustainObjStr;
    }
    
    if (config.debug?.gd_log_objects ?? false) {
      console.log(`Placed ${note.d > 3 ? "an opponent" : "a player"} ${obj.name} note at X: ${calcXPos.toLocaleString()}, Y: ${obj.yPos.toLocaleString()}`);
    }
  });

  events.forEach(event => {
    const calcXPos = calculateXPos(event.t, fnf.metadata.timeChanges[0].bpm);
    
    const objStr = `1,${3624},2,${calcXPos},3,${45};1,914,2,${calcXPos},3,${45},31,${Buffer.from(event.e).toString("base64")},32,${0.25};`;
    gd += objStr;

    if (config.debug?.gd_log_objects ?? false) {
      console.log(`Placed a ${event.e} event at X: ${calcXPos.toLocaleString()}, Y: 45`);
    }
  });

  if (config.debug?.gd_log_level ?? false) {
    console.log("level data:", gd);
    console.log();
  }


  
  const { level_name, level_desc, song_id, output_file_path } = config.gd_settings;

  const gdlvl = generateGdlvl(level_name, level_desc, gd, song_id);
  fs.writeFile(output_file_path, gdlvl);

  if (config.debug?.gd_log_gdlvl ?? false) {
    console.log("gdlvl file:", gdlvl);
    console.log();
  }
  
  const byteLength = Buffer.byteLength(gdlvl);
  const formattedFileSize = bytes(byteLength, { decimalPlaces: 2 });

  console.log("Saved level to", output_file_path, "size:", formattedFileSize);

  

  const levelNameRegex = /[^a-zA-Z0-9 ]/;

  if (levelNameRegex.test(level_name)) {
    console.warn("Warning: Level name has characters outside of the supported range (A-Z, 0-9) and cannot be uploaded to the Geometry Dash servers.");
  }
  
  if (level_name.length > 20) {
    console.warn("Warning: Level name has over 20 characters and cannot be uploaded to the Geometry Dash servers.");
  }
}



convert();