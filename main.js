const fs = require("fs/promises");
const JSZip = require("jszip");
const pako = require("pako");



async function getConfig() {
  const data = await fs.readFile("config.json", "utf8");
  return JSON.parse(data);
}



async function getSongData() {
  const config = await getConfig();
  const { chartType, fnfcFilePath, metadataFilePath, chartFilePath } = config.fnfSettings;

  
  let metadata;
  let chart;
  
  switch (chartType) {
    case "separateFiles":
      metadata = JSON.parse(await fs.readFile(metadataFilePath, "utf8"));
      chart = JSON.parse(await fs.readFile(chartFilePath, "utf8"));

      break;


    case "fnfc":
      const fnfc = fs.readFile(fnfcFilePath);

      const zip = new JSZip();
      const loadedZip = await zip.loadAsync(fnfc);

      const manifest = JSON.parse(await loadedZip.file("manifest.json").async("text"));
      const songId = manifest.songId;

      metadata = JSON.parse(await loadedZip.file(`${songId}-metadata.json`).async("text"));
      chart = JSON.parse(await loadedZip.file(`${songId}-chart.json`).async("text"));

      break;
  }

  return { metadata, chart };
}



function generateGdlvl(levelName, levelDesc, levelData) {
  const compressedLevelData = gzip(levelData);
  const xml = `<?xml version="1.0"?><plist version="1.0" gjver="2.0"><dict><k>kCEK</k><i>4</i><k>k2</k><s>${levelName}</s><k>k4</k><s>${compressedLevelData}</s><k>k3</k><s>${Buffer.from(levelDesc).toString("base64")}</s><k>k101</k><s>0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0</s><k>k13</k><t /><k>k21</k><i>2</i><k>k80</k><i>5</i><k>k156</k><s>1,1,0,0,0,0,0,0,0,373,0,0,0,0,0,0,0,0,16,2,1792435004,0,0</s><k>k50</k><i>51</i><k>k48</k><i>1</i><k>kI1</k><r>91.0975</r><k>kI2</k><r>62.7073</r><k>kI3</k><r>1</r><k>kI7</k><i>-1</i><k>kI6</k><d><k>0</k><s>0</s><k>1</k><s>0</s><k>2</k><s>0</s><k>3</k><s>0</s><k>4</k><s>0</s><k>5</k><s>0</s><k>6</k><s>0</s><k>7</k><s>0</s><k>8</k><s>0</s><k>9</k><s>0</s><k>10</k><s>0</s><k>11</k><s>0</s><k>12</k><s>0</s><k>13</k><s>0</s></d></dict></plist>`;

  return gzip(xml);
}

function gzip(str) {
  const compressed = pako.gzip(str);
  const base64 = Buffer.from(compressed).toString("base64")
    .replace(/\//g, "_")
    .replace(/\+/g, "-");
  
  return base64;
}



async function convert() {
  const config = await getConfig();
  const chartDifficulty = config.fnfSettings.chartDifficulty;
  
  const fnf = await getSongData();
  
  const events = fnf.chart.events;
  const notes = fnf.chart.notes[chartDifficulty];

  
  
  const mappedNotes = [
    { objId: 3812, yPos: 165, dir: -180, color: { h: -59, s: 1.00, b: 1.00 } },
    { objId: 3812, yPos: 135, dir: 90, color: { h: 180, s: 1.00, b: 1.00 } },
    { objId: 3812, yPos: 105, dir: -90, color: { h: 131, s: 1.00, b: 1.00 } },
    { objId: 3812, yPos: 75, dir: 0, color: { h: 0, s: 1.00, b: 1.00 } }
  ];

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
  gdReplace("[TOOL VERSION]", "ver. 1.0.0");
  

  
  notes.forEach(note => {
    const obj = mappedNotes[note.d % 4];
    const objStr = `1,${obj.objId},2,${(note.t / fnf.metadata.timeChanges[0].bpm) * 30 + 255},3,${obj.yPos},6,${obj.dir},32,1.5,41,1,43,${obj.color.h}a${obj.color.s}a${obj.color.b}a1a0;`;
    gd += objStr;
    // console.log(objStr);
  });

  events.forEach(event => {
    gd += `1,3624,2,${(event.t / fnf.metadata.timeChanges[0].bpm) + 255},3,45;1,914,2,${(event.t / 4) + 255},3,45,31,${Buffer.from(event.e).toString("base64")},32,0.25;`;
  });


  
  const { levelName, levelDesc, outputFilePath } = config.gdSettings;
  
  fs.writeFile(outputFilePath, generateGdlvl(levelName, levelDesc, gd));
  console.log("Saved level to", outputFilePath);
}



convert();