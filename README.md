<div align="center">
  <img src="logo-small.png">
</div>

<div align="center">
  <img src="https://img.shields.io/badge/version-1.0.0-blue?style=plastic">
</div>

---


This Node.js script reads a Friday Night Funkin' V-Slice metadata and chart file (also supports an FNFC file) and uses it to create a chart viewer level for Geometry Dash.
Note that this script only has support for V-Slice chart files. Others like Psych Engine and more may be supported in the future.

## How to use it

### [**Click here to download the program!**](https://github.com/Muffin5671/fnf2gd/archive/refs/heads/main.zip)

Unzip the program, locate `config.yaml` and edit it in your text editor. There is commented information in the file to let you know what certain properties mean. Edit the properties to your liking.

Once you have your preferred settings, open your computer's command line application, run `cd fnf2gd-main` to navigate to the program's folder (you might have to run it a second time), and run `node main.js`. This will run the program itself.

> [!NOTE]
> If you delete the `config.yaml` file, you will have to redownload it from this repository. The program will not work without it.

## The generated level file (`fnf2gd.gdlvl`)

Once the script finishes, it will save the level to `fnf2gd.gdlvl` (or the `output_file_path` property in `gd_settings`) which can be opened and played in Geometry Dash 2.209. You can even upload the level for other people to see a certain chart that you ported or made!


uhh I wanted to put some more in this readme but i don't really know what else to say

The next update might add support for pre-0.3 FNF charts/Psych Engine charts. Stay tuned for it

<sub>btw the "How to use it" section was going to be for non-developers but i would have to tell you everything about having to install node.js</sub>