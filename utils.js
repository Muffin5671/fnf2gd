const fs = require("node:fs/promises");
const JSZip = require("jszip");
const path = require("path");
const pako = require("pako");
const yaml = require("js-yaml");


// Get the config.yaml settings
async function getConfig() {
  try {
    const filePath = path.join(__dirname, "config.yaml");
    const data = await fs.readFile(filePath, "utf8");
    let parsed;
    try {
      parsed = yaml.load(data);
    } catch (e) {
      
    }

    return parsed;
  } catch (e) {
    if (e.code === "ENOENT") {
      console.error("Couldn't find config.yaml. If you deleted it, redownload it from https://github.com/Muffin5671/fnf2gd/blob/main/config.yaml!");
      process.exit(1);
    } else {
      console.error(`Failed to get ${e.path}, error code: ${e.code}`);
      process.exit(1);
    }
  }
}


// Get the FNF song data
async function getSongData() {
  const config = await getConfig();
  
  // snake_case looks awkward but its what I used in config.yaml
  const { import_type, fnfc_file_path, metadata_file_path, chart_file_path } = config.fnf_settings;

  
  let metadata;
  let chart;
  
  switch (import_type) {
    case "separate_files": // are there separate metadata and chart files?
      try {
        metadata = JSON.parse(await fs.readFile(metadata_file_path, "utf8"));
        chart = JSON.parse(await fs.readFile(chart_file_path, "utf8"));
      } catch (e) {
        if (e.code === "ENOENT") {
          console.error(`Couldn't find ${e.path}. Make sure the file exists and you didn't make a typo!`);
          process.exit(1);
        } else {
          console.error(`Failed to get ${e.path}, error code: ${e.code}`);
          process.exit(1);
        }
      }

      break;


    case "fnfc": // is this file a compressed FNFC?
      const fnfc = fs.readFile(fnfc_file_path);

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



function generateGdlvl(levelName, levelDesc, levelData, songID) {
  const compressedLevelData = gzip(levelData);
  const xml = `<?xml version="1.0"?><plist version="1.0" gjver="2.0"><dict><k>kCEK</k><i>4</i><k>k2</k><s>${levelName}</s><k>k4</k><s>${compressedLevelData}</s><k>k3</k><s>${Buffer.from(levelDesc).toString("base64")}</s><k>k45</k><i>${songID}</i><k>k101</k><s>0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0</s><k>k13</k><t /><k>k21</k><i>2</i><k>k80</k><i>5</i><k>k156</k><s>1,1,0,0,0,0,0,0,0,373,0,0,0,0,0,0,0,0,16,2,1792435004,0,0</s><k>k50</k><i>51</i><k>k48</k><i>1</i><k>kI1</k><r>91.0975</r><k>kI2</k><r>62.7073</r><k>kI3</k><r>1</r><k>kI7</k><i>-1</i><k>kI6</k><d><k>0</k><s>0</s><k>1</k><s>0</s><k>2</k><s>0</s><k>3</k><s>0</s><k>4</k><s>0</s><k>5</k><s>0</s><k>6</k><s>0</s><k>7</k><s>0</s><k>8</k><s>0</s><k>9</k><s>0</s><k>10</k><s>0</s><k>11</k><s>0</s><k>12</k><s>0</s><k>13</k><s>0</s></d></dict></plist>`;

  return gzip(xml);
}

function gzip(str) {
  const compressed = pako.gzip(str);
  const base64 = Buffer.from(compressed).toString("base64")
    .replace(/\//g, "_")
    .replace(/\+/g, "-");
  
  return base64;
}



module.exports = { getConfig, getSongData, generateGdlvl };