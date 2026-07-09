"use strict";
(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __esm = (fn, res, err) => function __init() {
    if (err) throw err[0];
    try {
      return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
    } catch (e) {
      throw err = [e], e;
    }
  };
  var __commonJS = (cb, mod2) => function __require() {
    try {
      return mod2 || (0, cb[__getOwnPropNames(cb)[0]])((mod2 = { exports: {} }).exports, mod2), mod2.exports;
    } catch (e) {
      throw mod2 = 0, e;
    }
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod2, isNodeMode, target) => (target = mod2 != null ? __create(__getProtoOf(mod2)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod2 || !mod2.__esModule ? __defProp(target, "default", { value: mod2, enumerable: true }) : target,
    mod2
  ));

  // node_modules/imagetracerjs/imagetracer_v1.2.6.js
  var require_imagetracer_v1_2_6 = __commonJS({
    "node_modules/imagetracerjs/imagetracer_v1.2.6.js"(exports, module) {
      (function() {
        "use strict";
        function ImageTracer() {
          var _this = this;
          this.versionnumber = "1.2.6", ////////////////////////////////////////////////////////////
          //
          //  API
          //
          ////////////////////////////////////////////////////////////
          // Loading an image from a URL, tracing when loaded,
          // then executing callback with the scaled svg string as argument
          this.imageToSVG = function(url, callback, options) {
            options = _this.checkoptions(options);
            _this.loadImage(
              url,
              function(canvas) {
                callback(
                  _this.imagedataToSVG(_this.getImgdata(canvas), options)
                );
              },
              options
            );
          }, // End of imageToSVG()
          // Tracing imagedata, then returning the scaled svg string
          this.imagedataToSVG = function(imgd, options) {
            options = _this.checkoptions(options);
            var td = _this.imagedataToTracedata(imgd, options);
            return _this.getsvgstring(td, options);
          }, // End of imagedataToSVG()
          // Loading an image from a URL, tracing when loaded,
          // then executing callback with tracedata as argument
          this.imageToTracedata = function(url, callback, options) {
            options = _this.checkoptions(options);
            _this.loadImage(
              url,
              function(canvas) {
                callback(
                  _this.imagedataToTracedata(_this.getImgdata(canvas), options)
                );
              },
              options
            );
          }, // End of imageToTracedata()
          // Tracing imagedata, then returning tracedata (layers with paths, palette, image size)
          this.imagedataToTracedata = function(imgd, options) {
            options = _this.checkoptions(options);
            var ii = _this.colorquantization(imgd, options);
            if (options.layering === 0) {
              var tracedata = {
                layers: [],
                palette: ii.palette,
                width: ii.array[0].length - 2,
                height: ii.array.length - 2
              };
              for (var colornum = 0; colornum < ii.palette.length; colornum++) {
                var tracedlayer = _this.batchtracepaths(
                  _this.internodes(
                    _this.pathscan(
                      _this.layeringstep(ii, colornum),
                      options.pathomit
                    ),
                    options
                  ),
                  options.ltres,
                  options.qtres
                );
                tracedata.layers.push(tracedlayer);
              }
            } else {
              var ls = _this.layering(ii);
              if (options.layercontainerid) {
                _this.drawLayers(ls, _this.specpalette, options.scale, options.layercontainerid);
              }
              var bps = _this.batchpathscan(ls, options.pathomit);
              var bis = _this.batchinternodes(bps, options);
              var tracedata = {
                layers: _this.batchtracelayers(bis, options.ltres, options.qtres),
                palette: ii.palette,
                width: imgd.width,
                height: imgd.height
              };
            }
            return tracedata;
          }, // End of imagedataToTracedata()
          this.optionpresets = {
            "default": {
              // Tracing
              corsenabled: false,
              ltres: 1,
              qtres: 1,
              pathomit: 8,
              rightangleenhance: true,
              // Color quantization
              colorsampling: 2,
              numberofcolors: 16,
              mincolorratio: 0,
              colorquantcycles: 3,
              // Layering method
              layering: 0,
              // SVG rendering
              strokewidth: 1,
              linefilter: false,
              scale: 1,
              roundcoords: 1,
              viewbox: false,
              desc: false,
              lcpr: 0,
              qcpr: 0,
              // Blur
              blurradius: 0,
              blurdelta: 20
            },
            "posterized1": { colorsampling: 0, numberofcolors: 2 },
            "posterized2": { numberofcolors: 4, blurradius: 5 },
            "curvy": { ltres: 0.01, linefilter: true, rightangleenhance: false },
            "sharp": { qtres: 0.01, linefilter: false },
            "detailed": { pathomit: 0, roundcoords: 2, ltres: 0.5, qtres: 0.5, numberofcolors: 64 },
            "smoothed": { blurradius: 5, blurdelta: 64 },
            "grayscale": { colorsampling: 0, colorquantcycles: 1, numberofcolors: 7 },
            "fixedpalette": { colorsampling: 0, colorquantcycles: 1, numberofcolors: 27 },
            "randomsampling1": { colorsampling: 1, numberofcolors: 8 },
            "randomsampling2": { colorsampling: 1, numberofcolors: 64 },
            "artistic1": { colorsampling: 0, colorquantcycles: 1, pathomit: 0, blurradius: 5, blurdelta: 64, ltres: 0.01, linefilter: true, numberofcolors: 16, strokewidth: 2 },
            "artistic2": { qtres: 0.01, colorsampling: 0, colorquantcycles: 1, numberofcolors: 4, strokewidth: 0 },
            "artistic3": { qtres: 10, ltres: 10, numberofcolors: 8 },
            "artistic4": { qtres: 10, ltres: 10, numberofcolors: 64, blurradius: 5, blurdelta: 256, strokewidth: 2 },
            "posterized3": {
              ltres: 1,
              qtres: 1,
              pathomit: 20,
              rightangleenhance: true,
              colorsampling: 0,
              numberofcolors: 3,
              mincolorratio: 0,
              colorquantcycles: 3,
              blurradius: 3,
              blurdelta: 20,
              strokewidth: 0,
              linefilter: false,
              roundcoords: 1,
              pal: [{ r: 0, g: 0, b: 100, a: 255 }, { r: 255, g: 255, b: 255, a: 255 }]
            }
          }, // End of optionpresets
          // creating options object, setting defaults for missing values
          this.checkoptions = function(options) {
            options = options || {};
            if (typeof options === "string") {
              options = options.toLowerCase();
              if (_this.optionpresets[options]) {
                options = _this.optionpresets[options];
              } else {
                options = {};
              }
            }
            var ok = Object.keys(_this.optionpresets["default"]);
            for (var k = 0; k < ok.length; k++) {
              if (!options.hasOwnProperty(ok[k])) {
                options[ok[k]] = _this.optionpresets["default"][ok[k]];
              }
            }
            return options;
          }, // End of checkoptions()
          ////////////////////////////////////////////////////////////
          //
          //  Vectorizing functions
          //
          ////////////////////////////////////////////////////////////
          // 1. Color quantization
          // Using a form of k-means clustering repeatead options.colorquantcycles times. http://en.wikipedia.org/wiki/Color_quantization
          this.colorquantization = function(imgd, options) {
            var arr = [], idx = 0, cd, cdl, ci, paletteacc = [], pixelnum = imgd.width * imgd.height, i, j, k, cnt, palette;
            if (imgd.data.length < pixelnum * 4) {
              var newimgddata = new Uint8ClampedArray(pixelnum * 4);
              for (var pxcnt = 0; pxcnt < pixelnum; pxcnt++) {
                newimgddata[pxcnt * 4] = imgd.data[pxcnt * 3];
                newimgddata[pxcnt * 4 + 1] = imgd.data[pxcnt * 3 + 1];
                newimgddata[pxcnt * 4 + 2] = imgd.data[pxcnt * 3 + 2];
                newimgddata[pxcnt * 4 + 3] = 255;
              }
              imgd.data = newimgddata;
            }
            for (j = 0; j < imgd.height + 2; j++) {
              arr[j] = [];
              for (i = 0; i < imgd.width + 2; i++) {
                arr[j][i] = -1;
              }
            }
            if (options.pal) {
              palette = options.pal;
            } else if (options.colorsampling === 0) {
              palette = _this.generatepalette(options.numberofcolors);
            } else if (options.colorsampling === 1) {
              palette = _this.samplepalette(options.numberofcolors, imgd);
            } else {
              palette = _this.samplepalette2(options.numberofcolors, imgd);
            }
            if (options.blurradius > 0) {
              imgd = _this.blur(imgd, options.blurradius, options.blurdelta);
            }
            for (cnt = 0; cnt < options.colorquantcycles; cnt++) {
              if (cnt > 0) {
                for (k = 0; k < palette.length; k++) {
                  if (paletteacc[k].n > 0) {
                    palette[k] = {
                      r: Math.floor(paletteacc[k].r / paletteacc[k].n),
                      g: Math.floor(paletteacc[k].g / paletteacc[k].n),
                      b: Math.floor(paletteacc[k].b / paletteacc[k].n),
                      a: Math.floor(paletteacc[k].a / paletteacc[k].n)
                    };
                  }
                  if (paletteacc[k].n / pixelnum < options.mincolorratio && cnt < options.colorquantcycles - 1) {
                    palette[k] = {
                      r: Math.floor(Math.random() * 255),
                      g: Math.floor(Math.random() * 255),
                      b: Math.floor(Math.random() * 255),
                      a: Math.floor(Math.random() * 255)
                    };
                  }
                }
              }
              for (i = 0; i < palette.length; i++) {
                paletteacc[i] = { r: 0, g: 0, b: 0, a: 0, n: 0 };
              }
              for (j = 0; j < imgd.height; j++) {
                for (i = 0; i < imgd.width; i++) {
                  idx = (j * imgd.width + i) * 4;
                  ci = 0;
                  cdl = 1024;
                  for (k = 0; k < palette.length; k++) {
                    cd = Math.abs(palette[k].r - imgd.data[idx]) + Math.abs(palette[k].g - imgd.data[idx + 1]) + Math.abs(palette[k].b - imgd.data[idx + 2]) + Math.abs(palette[k].a - imgd.data[idx + 3]);
                    if (cd < cdl) {
                      cdl = cd;
                      ci = k;
                    }
                  }
                  paletteacc[ci].r += imgd.data[idx];
                  paletteacc[ci].g += imgd.data[idx + 1];
                  paletteacc[ci].b += imgd.data[idx + 2];
                  paletteacc[ci].a += imgd.data[idx + 3];
                  paletteacc[ci].n++;
                  arr[j + 1][i + 1] = ci;
                }
              }
            }
            return { array: arr, palette };
          }, // End of colorquantization()
          // Sampling a palette from imagedata
          this.samplepalette = function(numberofcolors, imgd) {
            var idx, palette = [];
            for (var i = 0; i < numberofcolors; i++) {
              idx = Math.floor(Math.random() * imgd.data.length / 4) * 4;
              palette.push({ r: imgd.data[idx], g: imgd.data[idx + 1], b: imgd.data[idx + 2], a: imgd.data[idx + 3] });
            }
            return palette;
          }, // End of samplepalette()
          // Deterministic sampling a palette from imagedata: rectangular grid
          this.samplepalette2 = function(numberofcolors, imgd) {
            var idx, palette = [], ni = Math.ceil(Math.sqrt(numberofcolors)), nj = Math.ceil(numberofcolors / ni), vx = imgd.width / (ni + 1), vy = imgd.height / (nj + 1);
            for (var j = 0; j < nj; j++) {
              for (var i = 0; i < ni; i++) {
                if (palette.length === numberofcolors) {
                  break;
                } else {
                  idx = Math.floor((j + 1) * vy * imgd.width + (i + 1) * vx) * 4;
                  palette.push({ r: imgd.data[idx], g: imgd.data[idx + 1], b: imgd.data[idx + 2], a: imgd.data[idx + 3] });
                }
              }
            }
            return palette;
          }, // End of samplepalette2()
          // Generating a palette with numberofcolors
          this.generatepalette = function(numberofcolors) {
            var palette = [], rcnt, gcnt, bcnt;
            if (numberofcolors < 8) {
              var graystep = Math.floor(255 / (numberofcolors - 1));
              for (var i = 0; i < numberofcolors; i++) {
                palette.push({ r: i * graystep, g: i * graystep, b: i * graystep, a: 255 });
              }
            } else {
              var colorqnum = Math.floor(Math.pow(numberofcolors, 1 / 3)), colorstep = Math.floor(255 / (colorqnum - 1)), rndnum = numberofcolors - colorqnum * colorqnum * colorqnum;
              for (rcnt = 0; rcnt < colorqnum; rcnt++) {
                for (gcnt = 0; gcnt < colorqnum; gcnt++) {
                  for (bcnt = 0; bcnt < colorqnum; bcnt++) {
                    palette.push({ r: rcnt * colorstep, g: gcnt * colorstep, b: bcnt * colorstep, a: 255 });
                  }
                }
              }
              for (rcnt = 0; rcnt < rndnum; rcnt++) {
                palette.push({ r: Math.floor(Math.random() * 255), g: Math.floor(Math.random() * 255), b: Math.floor(Math.random() * 255), a: Math.floor(Math.random() * 255) });
              }
            }
            return palette;
          }, // End of generatepalette()
          // 2. Layer separation and edge detection
          // Edge node types ( ▓: this layer or 1; ░: not this layer or 0 )
          // 12  ░░  ▓░  ░▓  ▓▓  ░░  ▓░  ░▓  ▓▓  ░░  ▓░  ░▓  ▓▓  ░░  ▓░  ░▓  ▓▓
          // 48  ░░  ░░  ░░  ░░  ░▓  ░▓  ░▓  ░▓  ▓░  ▓░  ▓░  ▓░  ▓▓  ▓▓  ▓▓  ▓▓
          //     0   1   2   3   4   5   6   7   8   9   10  11  12  13  14  15
          this.layering = function(ii) {
            var layers = [], val = 0, ah = ii.array.length, aw = ii.array[0].length, n1, n2, n3, n4, n5, n6, n7, n8, i, j, k;
            for (k = 0; k < ii.palette.length; k++) {
              layers[k] = [];
              for (j = 0; j < ah; j++) {
                layers[k][j] = [];
                for (i = 0; i < aw; i++) {
                  layers[k][j][i] = 0;
                }
              }
            }
            for (j = 1; j < ah - 1; j++) {
              for (i = 1; i < aw - 1; i++) {
                val = ii.array[j][i];
                n1 = ii.array[j - 1][i - 1] === val ? 1 : 0;
                n2 = ii.array[j - 1][i] === val ? 1 : 0;
                n3 = ii.array[j - 1][i + 1] === val ? 1 : 0;
                n4 = ii.array[j][i - 1] === val ? 1 : 0;
                n5 = ii.array[j][i + 1] === val ? 1 : 0;
                n6 = ii.array[j + 1][i - 1] === val ? 1 : 0;
                n7 = ii.array[j + 1][i] === val ? 1 : 0;
                n8 = ii.array[j + 1][i + 1] === val ? 1 : 0;
                layers[val][j + 1][i + 1] = 1 + n5 * 2 + n8 * 4 + n7 * 8;
                if (!n4) {
                  layers[val][j + 1][i] = 0 + 2 + n7 * 4 + n6 * 8;
                }
                if (!n2) {
                  layers[val][j][i + 1] = 0 + n3 * 2 + n5 * 4 + 8;
                }
                if (!n1) {
                  layers[val][j][i] = 0 + n2 * 2 + 4 + n4 * 8;
                }
              }
            }
            return layers;
          }, // End of layering()
          // 2. Layer separation and edge detection
          // Edge node types ( ▓: this layer or 1; ░: not this layer or 0 )
          // 12  ░░  ▓░  ░▓  ▓▓  ░░  ▓░  ░▓  ▓▓  ░░  ▓░  ░▓  ▓▓  ░░  ▓░  ░▓  ▓▓
          // 48  ░░  ░░  ░░  ░░  ░▓  ░▓  ░▓  ░▓  ▓░  ▓░  ▓░  ▓░  ▓▓  ▓▓  ▓▓  ▓▓
          //     0   1   2   3   4   5   6   7   8   9   10  11  12  13  14  15
          this.layeringstep = function(ii, cnum) {
            var layer = [], val = 0, ah = ii.array.length, aw = ii.array[0].length, n1, n2, n3, n4, n5, n6, n7, n8, i, j, k;
            for (j = 0; j < ah; j++) {
              layer[j] = [];
              for (i = 0; i < aw; i++) {
                layer[j][i] = 0;
              }
            }
            for (j = 1; j < ah; j++) {
              for (i = 1; i < aw; i++) {
                layer[j][i] = (ii.array[j - 1][i - 1] === cnum ? 1 : 0) + (ii.array[j - 1][i] === cnum ? 2 : 0) + (ii.array[j][i - 1] === cnum ? 8 : 0) + (ii.array[j][i] === cnum ? 4 : 0);
              }
            }
            return layer;
          }, // End of layeringstep()
          // Point in polygon test
          this.pointinpoly = function(p, pa) {
            var isin = false;
            for (var i = 0, j = pa.length - 1; i < pa.length; j = i++) {
              isin = pa[i].y > p.y !== pa[j].y > p.y && p.x < (pa[j].x - pa[i].x) * (p.y - pa[i].y) / (pa[j].y - pa[i].y) + pa[i].x ? !isin : isin;
            }
            return isin;
          }, // Lookup tables for pathscan
          // pathscan_combined_lookup[ arr[py][px] ][ dir ] = [nextarrpypx, nextdir, deltapx, deltapy];
          this.pathscan_combined_lookup = [
            [[-1, -1, -1, -1], [-1, -1, -1, -1], [-1, -1, -1, -1], [-1, -1, -1, -1]],
            // arr[py][px]===0 is invalid
            [[0, 1, 0, -1], [-1, -1, -1, -1], [-1, -1, -1, -1], [0, 2, -1, 0]],
            [[-1, -1, -1, -1], [-1, -1, -1, -1], [0, 1, 0, -1], [0, 0, 1, 0]],
            [[0, 0, 1, 0], [-1, -1, -1, -1], [0, 2, -1, 0], [-1, -1, -1, -1]],
            [[-1, -1, -1, -1], [0, 0, 1, 0], [0, 3, 0, 1], [-1, -1, -1, -1]],
            [[13, 3, 0, 1], [13, 2, -1, 0], [7, 1, 0, -1], [7, 0, 1, 0]],
            [[-1, -1, -1, -1], [0, 1, 0, -1], [-1, -1, -1, -1], [0, 3, 0, 1]],
            [[0, 3, 0, 1], [0, 2, -1, 0], [-1, -1, -1, -1], [-1, -1, -1, -1]],
            [[0, 3, 0, 1], [0, 2, -1, 0], [-1, -1, -1, -1], [-1, -1, -1, -1]],
            [[-1, -1, -1, -1], [0, 1, 0, -1], [-1, -1, -1, -1], [0, 3, 0, 1]],
            [[11, 1, 0, -1], [14, 0, 1, 0], [14, 3, 0, 1], [11, 2, -1, 0]],
            [[-1, -1, -1, -1], [0, 0, 1, 0], [0, 3, 0, 1], [-1, -1, -1, -1]],
            [[0, 0, 1, 0], [-1, -1, -1, -1], [0, 2, -1, 0], [-1, -1, -1, -1]],
            [[-1, -1, -1, -1], [-1, -1, -1, -1], [0, 1, 0, -1], [0, 0, 1, 0]],
            [[0, 1, 0, -1], [-1, -1, -1, -1], [-1, -1, -1, -1], [0, 2, -1, 0]],
            [[-1, -1, -1, -1], [-1, -1, -1, -1], [-1, -1, -1, -1], [-1, -1, -1, -1]]
            // arr[py][px]===15 is invalid
          ], // 3. Walking through an edge node array, discarding edge node types 0 and 15 and creating paths from the rest.
          // Walk directions (dir): 0 > ; 1 ^ ; 2 < ; 3 v 
          this.pathscan = function(arr, pathomit) {
            var paths = [], pacnt = 0, pcnt = 0, px = 0, py = 0, w = arr[0].length, h = arr.length, dir = 0, pathfinished = true, holepath = false, lookuprow;
            for (var j = 0; j < h; j++) {
              for (var i = 0; i < w; i++) {
                if (arr[j][i] == 4 || arr[j][i] == 11) {
                  px = i;
                  py = j;
                  paths[pacnt] = {};
                  paths[pacnt].points = [];
                  paths[pacnt].boundingbox = [px, py, px, py];
                  paths[pacnt].holechildren = [];
                  pathfinished = false;
                  pcnt = 0;
                  holepath = arr[j][i] == 11;
                  dir = 1;
                  while (!pathfinished) {
                    paths[pacnt].points[pcnt] = {};
                    paths[pacnt].points[pcnt].x = px - 1;
                    paths[pacnt].points[pcnt].y = py - 1;
                    paths[pacnt].points[pcnt].t = arr[py][px];
                    if (px - 1 < paths[pacnt].boundingbox[0]) {
                      paths[pacnt].boundingbox[0] = px - 1;
                    }
                    if (px - 1 > paths[pacnt].boundingbox[2]) {
                      paths[pacnt].boundingbox[2] = px - 1;
                    }
                    if (py - 1 < paths[pacnt].boundingbox[1]) {
                      paths[pacnt].boundingbox[1] = py - 1;
                    }
                    if (py - 1 > paths[pacnt].boundingbox[3]) {
                      paths[pacnt].boundingbox[3] = py - 1;
                    }
                    lookuprow = _this.pathscan_combined_lookup[arr[py][px]][dir];
                    arr[py][px] = lookuprow[0];
                    dir = lookuprow[1];
                    px += lookuprow[2];
                    py += lookuprow[3];
                    if (px - 1 === paths[pacnt].points[0].x && py - 1 === paths[pacnt].points[0].y) {
                      pathfinished = true;
                      if (paths[pacnt].points.length < pathomit) {
                        paths.pop();
                      } else {
                        paths[pacnt].isholepath = holepath ? true : false;
                        if (holepath) {
                          var parentidx = 0, parentbbox = [-1, -1, w + 1, h + 1];
                          for (var parentcnt = 0; parentcnt < pacnt; parentcnt++) {
                            if (!paths[parentcnt].isholepath && _this.boundingboxincludes(paths[parentcnt].boundingbox, paths[pacnt].boundingbox) && _this.boundingboxincludes(parentbbox, paths[parentcnt].boundingbox) && _this.pointinpoly(paths[pacnt].points[0], paths[parentcnt].points)) {
                              parentidx = parentcnt;
                              parentbbox = paths[parentcnt].boundingbox;
                            }
                          }
                          paths[parentidx].holechildren.push(pacnt);
                        }
                        pacnt++;
                      }
                    }
                    pcnt++;
                  }
                }
              }
            }
            return paths;
          }, // End of pathscan()
          this.boundingboxincludes = function(parentbbox, childbbox) {
            return parentbbox[0] < childbbox[0] && parentbbox[1] < childbbox[1] && parentbbox[2] > childbbox[2] && parentbbox[3] > childbbox[3];
          }, // End of boundingboxincludes()
          // 3. Batch pathscan
          this.batchpathscan = function(layers, pathomit) {
            var bpaths = [];
            for (var k in layers) {
              if (!layers.hasOwnProperty(k)) {
                continue;
              }
              bpaths[k] = _this.pathscan(layers[k], pathomit);
            }
            return bpaths;
          }, // 4. interpollating between path points for nodes with 8 directions ( East, SouthEast, S, SW, W, NW, N, NE )
          this.internodes = function(paths, options) {
            var ins = [], palen = 0, nextidx = 0, nextidx2 = 0, previdx = 0, previdx2 = 0, pacnt, pcnt;
            for (pacnt = 0; pacnt < paths.length; pacnt++) {
              ins[pacnt] = {};
              ins[pacnt].points = [];
              ins[pacnt].boundingbox = paths[pacnt].boundingbox;
              ins[pacnt].holechildren = paths[pacnt].holechildren;
              ins[pacnt].isholepath = paths[pacnt].isholepath;
              palen = paths[pacnt].points.length;
              for (pcnt = 0; pcnt < palen; pcnt++) {
                nextidx = (pcnt + 1) % palen;
                nextidx2 = (pcnt + 2) % palen;
                previdx = (pcnt - 1 + palen) % palen;
                previdx2 = (pcnt - 2 + palen) % palen;
                if (options.rightangleenhance && _this.testrightangle(paths[pacnt], previdx2, previdx, pcnt, nextidx, nextidx2)) {
                  if (ins[pacnt].points.length > 0) {
                    ins[pacnt].points[ins[pacnt].points.length - 1].linesegment = _this.getdirection(
                      ins[pacnt].points[ins[pacnt].points.length - 1].x,
                      ins[pacnt].points[ins[pacnt].points.length - 1].y,
                      paths[pacnt].points[pcnt].x,
                      paths[pacnt].points[pcnt].y
                    );
                  }
                  ins[pacnt].points.push({
                    x: paths[pacnt].points[pcnt].x,
                    y: paths[pacnt].points[pcnt].y,
                    linesegment: _this.getdirection(
                      paths[pacnt].points[pcnt].x,
                      paths[pacnt].points[pcnt].y,
                      (paths[pacnt].points[pcnt].x + paths[pacnt].points[nextidx].x) / 2,
                      (paths[pacnt].points[pcnt].y + paths[pacnt].points[nextidx].y) / 2
                    )
                  });
                }
                ins[pacnt].points.push({
                  x: (paths[pacnt].points[pcnt].x + paths[pacnt].points[nextidx].x) / 2,
                  y: (paths[pacnt].points[pcnt].y + paths[pacnt].points[nextidx].y) / 2,
                  linesegment: _this.getdirection(
                    (paths[pacnt].points[pcnt].x + paths[pacnt].points[nextidx].x) / 2,
                    (paths[pacnt].points[pcnt].y + paths[pacnt].points[nextidx].y) / 2,
                    (paths[pacnt].points[nextidx].x + paths[pacnt].points[nextidx2].x) / 2,
                    (paths[pacnt].points[nextidx].y + paths[pacnt].points[nextidx2].y) / 2
                  )
                });
              }
            }
            return ins;
          }, // End of internodes()
          this.testrightangle = function(path, idx1, idx2, idx3, idx4, idx5) {
            return path.points[idx3].x === path.points[idx1].x && path.points[idx3].x === path.points[idx2].x && path.points[idx3].y === path.points[idx4].y && path.points[idx3].y === path.points[idx5].y || path.points[idx3].y === path.points[idx1].y && path.points[idx3].y === path.points[idx2].y && path.points[idx3].x === path.points[idx4].x && path.points[idx3].x === path.points[idx5].x;
          }, // End of testrightangle()
          this.getdirection = function(x1, y1, x2, y2) {
            var val = 8;
            if (x1 < x2) {
              if (y1 < y2) {
                val = 1;
              } else if (y1 > y2) {
                val = 7;
              } else {
                val = 0;
              }
            } else if (x1 > x2) {
              if (y1 < y2) {
                val = 3;
              } else if (y1 > y2) {
                val = 5;
              } else {
                val = 4;
              }
            } else {
              if (y1 < y2) {
                val = 2;
              } else if (y1 > y2) {
                val = 6;
              } else {
                val = 8;
              }
            }
            return val;
          }, // End of getdirection()
          // 4. Batch interpollation
          this.batchinternodes = function(bpaths, options) {
            var binternodes = [];
            for (var k in bpaths) {
              if (!bpaths.hasOwnProperty(k)) {
                continue;
              }
              binternodes[k] = _this.internodes(bpaths[k], options);
            }
            return binternodes;
          }, // 5. tracepath() : recursively trying to fit straight and quadratic spline segments on the 8 direction internode path
          // 5.1. Find sequences of points with only 2 segment types
          // 5.2. Fit a straight line on the sequence
          // 5.3. If the straight line fails (distance error > ltres), find the point with the biggest error
          // 5.4. Fit a quadratic spline through errorpoint (project this to get controlpoint), then measure errors on every point in the sequence
          // 5.5. If the spline fails (distance error > qtres), find the point with the biggest error, set splitpoint = fitting point
          // 5.6. Split sequence and recursively apply 5.2. - 5.6. to startpoint-splitpoint and splitpoint-endpoint sequences
          this.tracepath = function(path, ltres, qtres) {
            var pcnt = 0, segtype1, segtype2, seqend, smp = {};
            smp.segments = [];
            smp.boundingbox = path.boundingbox;
            smp.holechildren = path.holechildren;
            smp.isholepath = path.isholepath;
            while (pcnt < path.points.length) {
              segtype1 = path.points[pcnt].linesegment;
              segtype2 = -1;
              seqend = pcnt + 1;
              while ((path.points[seqend].linesegment === segtype1 || path.points[seqend].linesegment === segtype2 || segtype2 === -1) && seqend < path.points.length - 1) {
                if (path.points[seqend].linesegment !== segtype1 && segtype2 === -1) {
                  segtype2 = path.points[seqend].linesegment;
                }
                seqend++;
              }
              if (seqend === path.points.length - 1) {
                seqend = 0;
              }
              smp.segments = smp.segments.concat(_this.fitseq(path, ltres, qtres, pcnt, seqend));
              if (seqend > 0) {
                pcnt = seqend;
              } else {
                pcnt = path.points.length;
              }
            }
            return smp;
          }, // End of tracepath()
          // 5.2. - 5.6. recursively fitting a straight or quadratic line segment on this sequence of path nodes,
          // called from tracepath()
          this.fitseq = function(path, ltres, qtres, seqstart, seqend) {
            if (seqend > path.points.length || seqend < 0) {
              return [];
            }
            var errorpoint = seqstart, errorval = 0, curvepass = true, px, py, dist2;
            var tl = seqend - seqstart;
            if (tl < 0) {
              tl += path.points.length;
            }
            var vx = (path.points[seqend].x - path.points[seqstart].x) / tl, vy = (path.points[seqend].y - path.points[seqstart].y) / tl;
            var pcnt = (seqstart + 1) % path.points.length, pl;
            while (pcnt != seqend) {
              pl = pcnt - seqstart;
              if (pl < 0) {
                pl += path.points.length;
              }
              px = path.points[seqstart].x + vx * pl;
              py = path.points[seqstart].y + vy * pl;
              dist2 = (path.points[pcnt].x - px) * (path.points[pcnt].x - px) + (path.points[pcnt].y - py) * (path.points[pcnt].y - py);
              if (dist2 > ltres) {
                curvepass = false;
              }
              if (dist2 > errorval) {
                errorpoint = pcnt;
                errorval = dist2;
              }
              pcnt = (pcnt + 1) % path.points.length;
            }
            if (curvepass) {
              return [{ type: "L", x1: path.points[seqstart].x, y1: path.points[seqstart].y, x2: path.points[seqend].x, y2: path.points[seqend].y }];
            }
            var fitpoint = errorpoint;
            curvepass = true;
            errorval = 0;
            var t = (fitpoint - seqstart) / tl, t1 = (1 - t) * (1 - t), t2 = 2 * (1 - t) * t, t3 = t * t;
            var cpx = (t1 * path.points[seqstart].x + t3 * path.points[seqend].x - path.points[fitpoint].x) / -t2, cpy = (t1 * path.points[seqstart].y + t3 * path.points[seqend].y - path.points[fitpoint].y) / -t2;
            pcnt = seqstart + 1;
            while (pcnt != seqend) {
              t = (pcnt - seqstart) / tl;
              t1 = (1 - t) * (1 - t);
              t2 = 2 * (1 - t) * t;
              t3 = t * t;
              px = t1 * path.points[seqstart].x + t2 * cpx + t3 * path.points[seqend].x;
              py = t1 * path.points[seqstart].y + t2 * cpy + t3 * path.points[seqend].y;
              dist2 = (path.points[pcnt].x - px) * (path.points[pcnt].x - px) + (path.points[pcnt].y - py) * (path.points[pcnt].y - py);
              if (dist2 > qtres) {
                curvepass = false;
              }
              if (dist2 > errorval) {
                errorpoint = pcnt;
                errorval = dist2;
              }
              pcnt = (pcnt + 1) % path.points.length;
            }
            if (curvepass) {
              return [{ type: "Q", x1: path.points[seqstart].x, y1: path.points[seqstart].y, x2: cpx, y2: cpy, x3: path.points[seqend].x, y3: path.points[seqend].y }];
            }
            var splitpoint = fitpoint;
            return _this.fitseq(path, ltres, qtres, seqstart, splitpoint).concat(
              _this.fitseq(path, ltres, qtres, splitpoint, seqend)
            );
          }, // End of fitseq()
          // 5. Batch tracing paths
          this.batchtracepaths = function(internodepaths, ltres, qtres) {
            var btracedpaths = [];
            for (var k in internodepaths) {
              if (!internodepaths.hasOwnProperty(k)) {
                continue;
              }
              btracedpaths.push(_this.tracepath(internodepaths[k], ltres, qtres));
            }
            return btracedpaths;
          }, // 5. Batch tracing layers
          this.batchtracelayers = function(binternodes, ltres, qtres) {
            var btbis = [];
            for (var k in binternodes) {
              if (!binternodes.hasOwnProperty(k)) {
                continue;
              }
              btbis[k] = _this.batchtracepaths(binternodes[k], ltres, qtres);
            }
            return btbis;
          }, ////////////////////////////////////////////////////////////
          //
          //  SVG Drawing functions
          //
          ////////////////////////////////////////////////////////////
          // Rounding to given decimals https://stackoverflow.com/questions/11832914/round-to-at-most-2-decimal-places-in-javascript
          this.roundtodec = function(val, places) {
            return +val.toFixed(places);
          }, // Getting SVG path element string from a traced path
          this.svgpathstring = function(tracedata, lnum, pathnum, options) {
            var layer = tracedata.layers[lnum], smp = layer[pathnum], str = "", pcnt;
            if (options.linefilter && smp.segments.length < 3) {
              return str;
            }
            str = "<path " + (options.desc ? 'desc="l ' + lnum + " p " + pathnum + '" ' : "") + _this.tosvgcolorstr(tracedata.palette[lnum], options) + 'd="';
            if (options.roundcoords === -1) {
              str += "M " + smp.segments[0].x1 * options.scale + " " + smp.segments[0].y1 * options.scale + " ";
              for (pcnt = 0; pcnt < smp.segments.length; pcnt++) {
                str += smp.segments[pcnt].type + " " + smp.segments[pcnt].x2 * options.scale + " " + smp.segments[pcnt].y2 * options.scale + " ";
                if (smp.segments[pcnt].hasOwnProperty("x3")) {
                  str += smp.segments[pcnt].x3 * options.scale + " " + smp.segments[pcnt].y3 * options.scale + " ";
                }
              }
              str += "Z ";
            } else {
              str += "M " + _this.roundtodec(smp.segments[0].x1 * options.scale, options.roundcoords) + " " + _this.roundtodec(smp.segments[0].y1 * options.scale, options.roundcoords) + " ";
              for (pcnt = 0; pcnt < smp.segments.length; pcnt++) {
                str += smp.segments[pcnt].type + " " + _this.roundtodec(smp.segments[pcnt].x2 * options.scale, options.roundcoords) + " " + _this.roundtodec(smp.segments[pcnt].y2 * options.scale, options.roundcoords) + " ";
                if (smp.segments[pcnt].hasOwnProperty("x3")) {
                  str += _this.roundtodec(smp.segments[pcnt].x3 * options.scale, options.roundcoords) + " " + _this.roundtodec(smp.segments[pcnt].y3 * options.scale, options.roundcoords) + " ";
                }
              }
              str += "Z ";
            }
            for (var hcnt = 0; hcnt < smp.holechildren.length; hcnt++) {
              var hsmp = layer[smp.holechildren[hcnt]];
              if (options.roundcoords === -1) {
                if (hsmp.segments[hsmp.segments.length - 1].hasOwnProperty("x3")) {
                  str += "M " + hsmp.segments[hsmp.segments.length - 1].x3 * options.scale + " " + hsmp.segments[hsmp.segments.length - 1].y3 * options.scale + " ";
                } else {
                  str += "M " + hsmp.segments[hsmp.segments.length - 1].x2 * options.scale + " " + hsmp.segments[hsmp.segments.length - 1].y2 * options.scale + " ";
                }
                for (pcnt = hsmp.segments.length - 1; pcnt >= 0; pcnt--) {
                  str += hsmp.segments[pcnt].type + " ";
                  if (hsmp.segments[pcnt].hasOwnProperty("x3")) {
                    str += hsmp.segments[pcnt].x2 * options.scale + " " + hsmp.segments[pcnt].y2 * options.scale + " ";
                  }
                  str += hsmp.segments[pcnt].x1 * options.scale + " " + hsmp.segments[pcnt].y1 * options.scale + " ";
                }
              } else {
                if (hsmp.segments[hsmp.segments.length - 1].hasOwnProperty("x3")) {
                  str += "M " + _this.roundtodec(hsmp.segments[hsmp.segments.length - 1].x3 * options.scale) + " " + _this.roundtodec(hsmp.segments[hsmp.segments.length - 1].y3 * options.scale) + " ";
                } else {
                  str += "M " + _this.roundtodec(hsmp.segments[hsmp.segments.length - 1].x2 * options.scale) + " " + _this.roundtodec(hsmp.segments[hsmp.segments.length - 1].y2 * options.scale) + " ";
                }
                for (pcnt = hsmp.segments.length - 1; pcnt >= 0; pcnt--) {
                  str += hsmp.segments[pcnt].type + " ";
                  if (hsmp.segments[pcnt].hasOwnProperty("x3")) {
                    str += _this.roundtodec(hsmp.segments[pcnt].x2 * options.scale) + " " + _this.roundtodec(hsmp.segments[pcnt].y2 * options.scale) + " ";
                  }
                  str += _this.roundtodec(hsmp.segments[pcnt].x1 * options.scale) + " " + _this.roundtodec(hsmp.segments[pcnt].y1 * options.scale) + " ";
                }
              }
              str += "Z ";
            }
            str += '" />';
            if (options.lcpr || options.qcpr) {
              for (pcnt = 0; pcnt < smp.segments.length; pcnt++) {
                if (smp.segments[pcnt].hasOwnProperty("x3") && options.qcpr) {
                  str += '<circle cx="' + smp.segments[pcnt].x2 * options.scale + '" cy="' + smp.segments[pcnt].y2 * options.scale + '" r="' + options.qcpr + '" fill="cyan" stroke-width="' + options.qcpr * 0.2 + '" stroke="black" />';
                  str += '<circle cx="' + smp.segments[pcnt].x3 * options.scale + '" cy="' + smp.segments[pcnt].y3 * options.scale + '" r="' + options.qcpr + '" fill="white" stroke-width="' + options.qcpr * 0.2 + '" stroke="black" />';
                  str += '<line x1="' + smp.segments[pcnt].x1 * options.scale + '" y1="' + smp.segments[pcnt].y1 * options.scale + '" x2="' + smp.segments[pcnt].x2 * options.scale + '" y2="' + smp.segments[pcnt].y2 * options.scale + '" stroke-width="' + options.qcpr * 0.2 + '" stroke="cyan" />';
                  str += '<line x1="' + smp.segments[pcnt].x2 * options.scale + '" y1="' + smp.segments[pcnt].y2 * options.scale + '" x2="' + smp.segments[pcnt].x3 * options.scale + '" y2="' + smp.segments[pcnt].y3 * options.scale + '" stroke-width="' + options.qcpr * 0.2 + '" stroke="cyan" />';
                }
                if (!smp.segments[pcnt].hasOwnProperty("x3") && options.lcpr) {
                  str += '<circle cx="' + smp.segments[pcnt].x2 * options.scale + '" cy="' + smp.segments[pcnt].y2 * options.scale + '" r="' + options.lcpr + '" fill="white" stroke-width="' + options.lcpr * 0.2 + '" stroke="black" />';
                }
              }
              for (var hcnt = 0; hcnt < smp.holechildren.length; hcnt++) {
                var hsmp = layer[smp.holechildren[hcnt]];
                for (pcnt = 0; pcnt < hsmp.segments.length; pcnt++) {
                  if (hsmp.segments[pcnt].hasOwnProperty("x3") && options.qcpr) {
                    str += '<circle cx="' + hsmp.segments[pcnt].x2 * options.scale + '" cy="' + hsmp.segments[pcnt].y2 * options.scale + '" r="' + options.qcpr + '" fill="cyan" stroke-width="' + options.qcpr * 0.2 + '" stroke="black" />';
                    str += '<circle cx="' + hsmp.segments[pcnt].x3 * options.scale + '" cy="' + hsmp.segments[pcnt].y3 * options.scale + '" r="' + options.qcpr + '" fill="white" stroke-width="' + options.qcpr * 0.2 + '" stroke="black" />';
                    str += '<line x1="' + hsmp.segments[pcnt].x1 * options.scale + '" y1="' + hsmp.segments[pcnt].y1 * options.scale + '" x2="' + hsmp.segments[pcnt].x2 * options.scale + '" y2="' + hsmp.segments[pcnt].y2 * options.scale + '" stroke-width="' + options.qcpr * 0.2 + '" stroke="cyan" />';
                    str += '<line x1="' + hsmp.segments[pcnt].x2 * options.scale + '" y1="' + hsmp.segments[pcnt].y2 * options.scale + '" x2="' + hsmp.segments[pcnt].x3 * options.scale + '" y2="' + hsmp.segments[pcnt].y3 * options.scale + '" stroke-width="' + options.qcpr * 0.2 + '" stroke="cyan" />';
                  }
                  if (!hsmp.segments[pcnt].hasOwnProperty("x3") && options.lcpr) {
                    str += '<circle cx="' + hsmp.segments[pcnt].x2 * options.scale + '" cy="' + hsmp.segments[pcnt].y2 * options.scale + '" r="' + options.lcpr + '" fill="white" stroke-width="' + options.lcpr * 0.2 + '" stroke="black" />';
                  }
                }
              }
            }
            return str;
          }, // End of svgpathstring()
          // Converting tracedata to an SVG string
          this.getsvgstring = function(tracedata, options) {
            options = _this.checkoptions(options);
            var w = tracedata.width * options.scale, h = tracedata.height * options.scale;
            var svgstr = "<svg " + (options.viewbox ? 'viewBox="0 0 ' + w + " " + h + '" ' : 'width="' + w + '" height="' + h + '" ') + 'version="1.1" xmlns="http://www.w3.org/2000/svg" desc="Created with imagetracer.js version ' + _this.versionnumber + '" >';
            for (var lcnt = 0; lcnt < tracedata.layers.length; lcnt++) {
              for (var pcnt = 0; pcnt < tracedata.layers[lcnt].length; pcnt++) {
                if (!tracedata.layers[lcnt][pcnt].isholepath) {
                  svgstr += _this.svgpathstring(tracedata, lcnt, pcnt, options);
                }
              }
            }
            svgstr += "</svg>";
            return svgstr;
          }, // End of getsvgstring()
          // Comparator for numeric Array.sort
          this.compareNumbers = function(a, b) {
            return a - b;
          }, // Convert color object to rgba string
          this.torgbastr = function(c) {
            return "rgba(" + c.r + "," + c.g + "," + c.b + "," + c.a + ")";
          }, // Convert color object to SVG color string
          this.tosvgcolorstr = function(c, options) {
            return 'fill="rgb(' + c.r + "," + c.g + "," + c.b + ')" stroke="rgb(' + c.r + "," + c.g + "," + c.b + ')" stroke-width="' + options.strokewidth + '" opacity="' + c.a / 255 + '" ';
          }, // Helper function: Appending an <svg> element to a container from an svgstring
          this.appendSVGString = function(svgstr, parentid) {
            var div;
            if (parentid) {
              div = document.getElementById(parentid);
              if (!div) {
                div = document.createElement("div");
                div.id = parentid;
                document.body.appendChild(div);
              }
            } else {
              div = document.createElement("div");
              document.body.appendChild(div);
            }
            div.innerHTML += svgstr;
          }, ////////////////////////////////////////////////////////////
          //
          //  Canvas functions
          //
          ////////////////////////////////////////////////////////////
          // Gaussian kernels for blur
          this.gks = [
            [0.27901, 0.44198, 0.27901],
            [0.135336, 0.228569, 0.272192, 0.228569, 0.135336],
            [0.086776, 0.136394, 0.178908, 0.195843, 0.178908, 0.136394, 0.086776],
            [0.063327, 0.093095, 0.122589, 0.144599, 0.152781, 0.144599, 0.122589, 0.093095, 0.063327],
            [0.049692, 0.069304, 0.089767, 0.107988, 0.120651, 0.125194, 0.120651, 0.107988, 0.089767, 0.069304, 0.049692]
          ], // Selective Gaussian blur for preprocessing
          this.blur = function(imgd, radius, delta) {
            var i, j, k, d, idx, racc, gacc, bacc, aacc, wacc;
            var imgd2 = { width: imgd.width, height: imgd.height, data: [] };
            radius = Math.floor(radius);
            if (radius < 1) {
              return imgd;
            }
            if (radius > 5) {
              radius = 5;
            }
            delta = Math.abs(delta);
            if (delta > 1024) {
              delta = 1024;
            }
            var thisgk = _this.gks[radius - 1];
            for (j = 0; j < imgd.height; j++) {
              for (i = 0; i < imgd.width; i++) {
                racc = 0;
                gacc = 0;
                bacc = 0;
                aacc = 0;
                wacc = 0;
                for (k = -radius; k < radius + 1; k++) {
                  if (i + k > 0 && i + k < imgd.width) {
                    idx = (j * imgd.width + i + k) * 4;
                    racc += imgd.data[idx] * thisgk[k + radius];
                    gacc += imgd.data[idx + 1] * thisgk[k + radius];
                    bacc += imgd.data[idx + 2] * thisgk[k + radius];
                    aacc += imgd.data[idx + 3] * thisgk[k + radius];
                    wacc += thisgk[k + radius];
                  }
                }
                idx = (j * imgd.width + i) * 4;
                imgd2.data[idx] = Math.floor(racc / wacc);
                imgd2.data[idx + 1] = Math.floor(gacc / wacc);
                imgd2.data[idx + 2] = Math.floor(bacc / wacc);
                imgd2.data[idx + 3] = Math.floor(aacc / wacc);
              }
            }
            var himgd = new Uint8ClampedArray(imgd2.data);
            for (j = 0; j < imgd.height; j++) {
              for (i = 0; i < imgd.width; i++) {
                racc = 0;
                gacc = 0;
                bacc = 0;
                aacc = 0;
                wacc = 0;
                for (k = -radius; k < radius + 1; k++) {
                  if (j + k > 0 && j + k < imgd.height) {
                    idx = ((j + k) * imgd.width + i) * 4;
                    racc += himgd[idx] * thisgk[k + radius];
                    gacc += himgd[idx + 1] * thisgk[k + radius];
                    bacc += himgd[idx + 2] * thisgk[k + radius];
                    aacc += himgd[idx + 3] * thisgk[k + radius];
                    wacc += thisgk[k + radius];
                  }
                }
                idx = (j * imgd.width + i) * 4;
                imgd2.data[idx] = Math.floor(racc / wacc);
                imgd2.data[idx + 1] = Math.floor(gacc / wacc);
                imgd2.data[idx + 2] = Math.floor(bacc / wacc);
                imgd2.data[idx + 3] = Math.floor(aacc / wacc);
              }
            }
            for (j = 0; j < imgd.height; j++) {
              for (i = 0; i < imgd.width; i++) {
                idx = (j * imgd.width + i) * 4;
                d = Math.abs(imgd2.data[idx] - imgd.data[idx]) + Math.abs(imgd2.data[idx + 1] - imgd.data[idx + 1]) + Math.abs(imgd2.data[idx + 2] - imgd.data[idx + 2]) + Math.abs(imgd2.data[idx + 3] - imgd.data[idx + 3]);
                if (d > delta) {
                  imgd2.data[idx] = imgd.data[idx];
                  imgd2.data[idx + 1] = imgd.data[idx + 1];
                  imgd2.data[idx + 2] = imgd.data[idx + 2];
                  imgd2.data[idx + 3] = imgd.data[idx + 3];
                }
              }
            }
            return imgd2;
          }, // End of blur()
          // Helper function: loading an image from a URL, then executing callback with canvas as argument
          this.loadImage = function(url, callback, options) {
            var img = new Image();
            if (options && options.corsenabled) {
              img.crossOrigin = "Anonymous";
            }
            img.onload = function() {
              var canvas = document.createElement("canvas");
              canvas.width = img.width;
              canvas.height = img.height;
              var context = canvas.getContext("2d");
              context.drawImage(img, 0, 0);
              callback(canvas);
            };
            img.src = url;
          }, // Helper function: getting ImageData from a canvas
          this.getImgdata = function(canvas) {
            var context = canvas.getContext("2d");
            return context.getImageData(0, 0, canvas.width, canvas.height);
          }, // Special palette to use with drawlayers()
          this.specpalette = [
            { r: 0, g: 0, b: 0, a: 255 },
            { r: 128, g: 128, b: 128, a: 255 },
            { r: 0, g: 0, b: 128, a: 255 },
            { r: 64, g: 64, b: 128, a: 255 },
            { r: 192, g: 192, b: 192, a: 255 },
            { r: 255, g: 255, b: 255, a: 255 },
            { r: 128, g: 128, b: 192, a: 255 },
            { r: 0, g: 0, b: 192, a: 255 },
            { r: 128, g: 0, b: 0, a: 255 },
            { r: 128, g: 64, b: 64, a: 255 },
            { r: 128, g: 0, b: 128, a: 255 },
            { r: 168, g: 168, b: 168, a: 255 },
            { r: 192, g: 128, b: 128, a: 255 },
            { r: 192, g: 0, b: 0, a: 255 },
            { r: 255, g: 255, b: 255, a: 255 },
            { r: 0, g: 128, b: 0, a: 255 }
          ], // Helper function: Drawing all edge node layers into a container
          this.drawLayers = function(layers, palette, scale, parentid) {
            scale = scale || 1;
            var w, h, i, j, k;
            var div;
            if (parentid) {
              div = document.getElementById(parentid);
              if (!div) {
                div = document.createElement("div");
                div.id = parentid;
                document.body.appendChild(div);
              }
            } else {
              div = document.createElement("div");
              document.body.appendChild(div);
            }
            for (k in layers) {
              if (!layers.hasOwnProperty(k)) {
                continue;
              }
              w = layers[k][0].length;
              h = layers[k].length;
              var canvas = document.createElement("canvas");
              canvas.width = w * scale;
              canvas.height = h * scale;
              var context = canvas.getContext("2d");
              for (j = 0; j < h; j++) {
                for (i = 0; i < w; i++) {
                  context.fillStyle = _this.torgbastr(palette[layers[k][j][i] % palette.length]);
                  context.fillRect(i * scale, j * scale, scale, scale);
                }
              }
              div.appendChild(canvas);
            }
          };
        }
        if (typeof define === "function" && define.amd) {
          define(function() {
            return new ImageTracer();
          });
        } else if (typeof module !== "undefined") {
          module.exports = new ImageTracer();
        } else if (typeof self !== "undefined") {
          self.ImageTracer = new ImageTracer();
        } else window.ImageTracer = new ImageTracer();
      })();
    }
  });

  // node_modules/@cadit-app/potrace-ts/dist/Point.js
  function sign(i) {
    return i > 0 ? 1 : i < 0 ? -1 : 0;
  }
  var Point;
  var init_Point = __esm({
    "node_modules/@cadit-app/potrace-ts/dist/Point.js"() {
      Point = class _Point {
        constructor(x = 0, y = 0) {
          this.x = x;
          this.y = y;
        }
        copy() {
          return new _Point(this.x, this.y);
        }
        toIndex(width, height) {
          if (this.x < 0 || this.y < 0 || this.x >= width || this.y >= height)
            return null;
          return width * this.y + this.x;
        }
        lerp(point, lambda) {
          const x = this.x + lambda * (point.x - this.x);
          const y = this.y + lambda * (point.y - this.y);
          return new _Point(x, y);
        }
        dorthInfty(point) {
          const x = -sign(point.y - this.y);
          const y = sign(point.x - this.x);
          return new _Point(x, y);
        }
        ddenom(point) {
          const r = this.dorthInfty(point);
          return r.y * (point.x - this.x) - r.x * (point.y - this.y);
        }
        dpara(p1, p2) {
          const x1 = p1.x - this.x;
          const y1 = p1.y - this.y;
          const x2 = p2.x - this.x;
          const y2 = p2.y - this.y;
          return x1 * y2 - x2 * y1;
        }
        interval(p1, p2) {
          const denom = this.ddenom(p2);
          if (denom === 0)
            return 1e7;
          return -this.dpara(p1, p2) / denom;
        }
        subtract(p) {
          return new _Point(this.x - p.x, this.y - p.y);
        }
        add(p) {
          return new _Point(this.x + p.x, this.y + p.y);
        }
        multiply(s) {
          return new _Point(this.x * s, this.y * s);
        }
        dot(p) {
          return this.x * p.x + this.y * p.y;
        }
        cross(p) {
          return this.x * p.y - this.y * p.x;
        }
      };
    }
  });

  // node_modules/@cadit-app/potrace-ts/dist/Bitmap.js
  var Bitmap;
  var init_Bitmap = __esm({
    "node_modules/@cadit-app/potrace-ts/dist/Bitmap.js"() {
      init_Point();
      Bitmap = class _Bitmap {
        constructor(width, height) {
          this.width = width;
          this.height = height;
          this.size = width * height;
          this.data = new Int8Array(this.size);
        }
        /**
         * Check if pixel at (x, y) is set (black/foreground)
         */
        at(x, y) {
          return x >= 0 && x < this.width && y >= 0 && y < this.height && this.data[this.width * y + x] === 1;
        }
        /**
         * Toggle pixel at (x, y)
         */
        flip(x, y) {
          if (this.at(x, y)) {
            this.data[this.width * y + x] = 0;
          } else {
            this.data[this.width * y + x] = 1;
          }
        }
        /**
         * Create a copy of this bitmap
         */
        copy() {
          const bitmap = new _Bitmap(this.width, this.height);
          for (let i = 0; i < this.size; i++) {
            bitmap.data[i] = this.data[i];
          }
          return bitmap;
        }
        /**
         * Convert flat index to Point
         */
        index(i) {
          const x = i % this.width;
          const y = Math.floor(i / this.width);
          return new Point(x, y);
        }
        /**
         * XOR a path with the bitmap
         */
        xOrPath(path) {
          let y1 = path.points[0].y;
          for (let i = 1; i < path.points.length; i++) {
            const x = path.points[i].x;
            const y = path.points[i].y;
            if (y !== y1) {
              const minY = Math.min(y1, y);
              const maxX = path.maxX;
              for (let j = x; j < maxX; j++) {
                this.flip(j, minY);
              }
              y1 = y;
            }
          }
        }
      };
    }
  });

  // node_modules/@cadit-app/potrace-ts/dist/utils.js
  function sign2(i) {
    return i > 0 ? 1 : i < 0 ? -1 : 0;
  }
  function imageDataToBitmap(imageData, threshold = 128, blackOnWhite = true) {
    const { width, height, data } = imageData;
    const bitmap = new Bitmap(width, height);
    for (let i = 0; i < width * height; i++) {
      const idx = i * 4;
      const opacity = data[idx + 3] / 255;
      const r = 255 + (data[idx + 0] - 255) * opacity;
      const g = 255 + (data[idx + 1] - 255) * opacity;
      const b = 255 + (data[idx + 2] - 255) * opacity;
      const lum = Math.round(0.2126 * r + 0.7153 * g + 0.0721 * b);
      if (blackOnWhite) {
        bitmap.data[i] = lum > threshold ? 0 : 1;
      } else {
        bitmap.data[i] = lum < threshold ? 0 : 1;
      }
    }
    return bitmap;
  }
  var init_utils = __esm({
    "node_modules/@cadit-app/potrace-ts/dist/utils.js"() {
      init_Bitmap();
    }
  });

  // node_modules/@cadit-app/potrace-ts/dist/Path.js
  var Path;
  var init_Path = __esm({
    "node_modules/@cadit-app/potrace-ts/dist/Path.js"() {
      Path = class {
        constructor(points, area, isHole) {
          this.points = points;
          this.area = area;
          this.isHole = isHole;
          const xValues = this.points.map(({ x }) => x);
          const yValues = this.points.map(({ y }) => y);
          this.minX = Math.min(...xValues);
          this.minY = Math.min(...yValues);
          this.maxX = Math.max(...xValues);
          this.maxY = Math.max(...yValues);
          this.curve = {};
        }
        reverse() {
          if (this.curve && this.curve.vertex) {
            this.curve.vertex.reverse();
          }
        }
      };
    }
  });

  // node_modules/@cadit-app/potrace-ts/dist/bitmapToPathList.js
  function bitmapToPathList(bitmap, options) {
    const bitmapTarget = bitmap.copy();
    const pathList = [];
    for (let point = findNext(new Point(0, 0), bitmapTarget); point; point = findNext(point, bitmapTarget)) {
      const path = findPath(point, bitmap, bitmapTarget, options);
      if (path.area > options.turdsize)
        pathList.push(path);
      bitmapTarget.xOrPath(path);
    }
    return pathList;
  }
  function findNext(point, bitmapTarget) {
    const startIndex = point.toIndex(bitmapTarget.width, bitmapTarget.height);
    if (startIndex === null)
      return false;
    for (let i = startIndex; i < bitmapTarget.size; i++) {
      if (bitmapTarget.data[i])
        return bitmapTarget.index(i);
    }
    return false;
  }
  function findPath(point, bitmap, bitmapTarget, options) {
    let { x, y } = point;
    let dirX = 0;
    let dirY = 1;
    const points = [];
    let area = 0;
    const isHole = !bitmap.at(x, y);
    while (true) {
      points.push(new Point(x, y));
      x += dirX;
      y += dirY;
      area -= x * dirY;
      if (x === point.x && y === point.y)
        break;
      const left = bitmapTarget.at(x + (dirX + dirY - 1) / 2, y + (dirY - dirX - 1) / 2);
      const right = bitmapTarget.at(x + (dirX - dirY - 1) / 2, y + (dirY + dirX - 1) / 2);
      if (right && !left) {
        if (turn(options.turnpolicy, isHole, bitmapTarget, x, y)) {
          const tmp = dirX;
          dirX = -dirY;
          dirY = tmp;
        } else {
          const tmp = dirX;
          dirX = dirY;
          dirY = -tmp;
        }
      } else if (right) {
        const tmp = dirX;
        dirX = -dirY;
        dirY = tmp;
      } else if (!left) {
        const tmp = dirX;
        dirX = dirY;
        dirY = -tmp;
      }
    }
    return new Path(points, area, isHole);
  }
  function turn(turnpolicy, isHole, bitmap, x, y) {
    switch (turnpolicy) {
      case "right":
        return true;
      case "black":
        return !isHole;
      case "white":
        return isHole;
      case "majority":
        return majority(x, y, bitmap);
      case "minority":
        return !majority(x, y, bitmap);
      default:
        return true;
    }
  }
  function majority(x, y, bitmap) {
    for (let i = 2; i < 5; i++) {
      let ct = 0;
      for (let a = -i + 1; a <= i - 1; a++) {
        ct += bitmap.at(x + a, y + i - 1) ? 1 : -1;
        ct += bitmap.at(x + i - 1, y + a - 1) ? 1 : -1;
        ct += bitmap.at(x + a - 1, y - i) ? 1 : -1;
        ct += bitmap.at(x - i, y + a) ? 1 : -1;
      }
      if (ct > 0) {
        return true;
      } else if (ct < 0) {
        return false;
      }
    }
    return false;
  }
  var init_bitmapToPathList = __esm({
    "node_modules/@cadit-app/potrace-ts/dist/bitmapToPathList.js"() {
      init_Path();
      init_Point();
    }
  });

  // node_modules/@cadit-app/potrace-ts/dist/Curve.js
  var Curve;
  var init_Curve = __esm({
    "node_modules/@cadit-app/potrace-ts/dist/Curve.js"() {
      Curve = class {
        constructor(n) {
          this.n = n;
          this.tag = new Array(n);
          this.c = new Array(n * 3);
          this.alphaCurve = 0;
          this.vertex = new Array(n);
          this.alpha = new Array(n);
          this.alpha0 = new Array(n);
          this.beta = new Array(n);
        }
      };
    }
  });

  // node_modules/@cadit-app/potrace-ts/dist/Quad.js
  var Quad;
  var init_Quad = __esm({
    "node_modules/@cadit-app/potrace-ts/dist/Quad.js"() {
      Quad = class {
        constructor() {
          this.data = [
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0
          ];
        }
        at(x, y) {
          return this.data[x * 3 + y];
        }
      };
    }
  });

  // node_modules/@cadit-app/potrace-ts/dist/Sum.js
  var Sum;
  var init_Sum = __esm({
    "node_modules/@cadit-app/potrace-ts/dist/Sum.js"() {
      Sum = class {
        constructor(x, y, xy, x2, y2) {
          this.x = x;
          this.y = y;
          this.xy = xy;
          this.x2 = x2;
          this.y2 = y2;
        }
      };
    }
  });

  // node_modules/@cadit-app/potrace-ts/dist/processPath.js
  function processPath(pathList, options) {
    for (const path of pathList) {
      calcSums(path);
      calcLon(path);
      bestPolygon(path);
      adjustVertices(path);
      if (path.isHole)
        path.reverse();
      smooth(path, options);
      if (options.optcurve)
        optiCurve(path, options);
    }
  }
  function mod(a, n) {
    return a >= n ? a % n : a >= 0 ? a : n - 1 - (-1 - a) % n;
  }
  function xprod(p1, p2) {
    return p1.x * p2.y - p1.y * p2.x;
  }
  function cyclic(a, b, c) {
    if (a <= c) {
      return a <= b && b < c;
    } else {
      return a <= b || b < c;
    }
  }
  function quadform(Q, w) {
    const v = [w.x, w.y, 1];
    let sum = 0;
    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 3; j++) {
        sum += v[i] * Q.at(i, j) * v[j];
      }
    }
    return sum;
  }
  function dpara(p0, p1, p2) {
    const x1 = p1.x - p0.x;
    const y1 = p1.y - p0.y;
    const x2 = p2.x - p0.x;
    const y2 = p2.y - p0.y;
    return x1 * y2 - x2 * y1;
  }
  function cprod(p0, p1, p2, p3) {
    const x1 = p1.x - p0.x;
    const y1 = p1.y - p0.y;
    const x2 = p3.x - p2.x;
    const y2 = p3.y - p2.y;
    return x1 * y2 - x2 * y1;
  }
  function iprod(p0, p1, p2) {
    const x1 = p1.x - p0.x;
    const y1 = p1.y - p0.y;
    const x2 = p2.x - p0.x;
    const y2 = p2.y - p0.y;
    return x1 * x2 + y1 * y2;
  }
  function iprod1(p0, p1, p2, p3) {
    const x1 = p1.x - p0.x;
    const y1 = p1.y - p0.y;
    const x2 = p3.x - p2.x;
    const y2 = p3.y - p2.y;
    return x1 * x2 + y1 * y2;
  }
  function ddist(p, q) {
    return Math.sqrt((p.x - q.x) * (p.x - q.x) + (p.y - q.y) * (p.y - q.y));
  }
  function bezier(t, p0, p1, p2, p3) {
    const s = 1 - t;
    const res = new Point();
    res.x = s * s * s * p0.x + 3 * (s * s * t) * p1.x + 3 * (t * t * s) * p2.x + t * t * t * p3.x;
    res.y = s * s * s * p0.y + 3 * (s * s * t) * p1.y + 3 * (t * t * s) * p2.y + t * t * t * p3.y;
    return res;
  }
  function tangent(p0, p1, p2, p3, q0, q1) {
    const A = cprod(p0, p1, q0, q1);
    const B = cprod(p1, p2, q0, q1);
    const C = cprod(p2, p3, q0, q1);
    const a = A - 2 * B + C;
    const b = -2 * A + 2 * B;
    const c = A;
    const d = b * b - 4 * a * c;
    if (a === 0 || d < 0) {
      return -1;
    }
    const s = Math.sqrt(d);
    const r1 = (-b + s) / (2 * a);
    const r2 = (-b - s) / (2 * a);
    if (r1 >= 0 && r1 <= 1) {
      return r1;
    } else if (r2 >= 0 && r2 <= 1) {
      return r2;
    } else {
      return -1;
    }
  }
  function calcSums(path) {
    path.x0 = path.points[0].x;
    path.y0 = path.points[0].y;
    path.sums = [];
    const s = path.sums;
    s.push(new Sum(0, 0, 0, 0, 0));
    for (let i = 0; i < path.points.length; i++) {
      const x = path.points[i].x - path.x0;
      const y = path.points[i].y - path.y0;
      s.push(new Sum(s[i].x + x, s[i].y + y, s[i].xy + x * y, s[i].x2 + x * x, s[i].y2 + y * y));
    }
  }
  function calcLon(path) {
    const n = path.points.length;
    const pt = path.points;
    const pivk = new Array(n);
    const nc = new Array(n);
    const ct = [0, 0, 0, 0];
    path.lon = new Array(n);
    const constraint = [new Point(), new Point()];
    const cur = new Point();
    const off = new Point();
    const dk = new Point();
    let k = 0;
    for (let i = n - 1; i >= 0; i--) {
      if (pt[i].x !== pt[k].x && pt[i].y !== pt[k].y) {
        k = i + 1;
      }
      nc[i] = k;
    }
    for (let i = n - 1; i >= 0; i--) {
      ct[0] = ct[1] = ct[2] = ct[3] = 0;
      let dir = Math.floor((3 + 3 * (pt[mod(i + 1, n)].x - pt[i].x) + (pt[mod(i + 1, n)].y - pt[i].y)) / 2);
      ct[dir]++;
      constraint[0].x = 0;
      constraint[0].y = 0;
      constraint[1].x = 0;
      constraint[1].y = 0;
      k = nc[i];
      let k1 = i;
      let foundk = 0;
      while (true) {
        dir = Math.floor((3 + 3 * sign2(pt[k].x - pt[k1].x) + sign2(pt[k].y - pt[k1].y)) / 2);
        ct[dir]++;
        if (ct[0] && ct[1] && ct[2] && ct[3]) {
          pivk[i] = k1;
          foundk = 1;
          break;
        }
        cur.x = pt[k].x - pt[i].x;
        cur.y = pt[k].y - pt[i].y;
        if (xprod(constraint[0], cur) < 0 || xprod(constraint[1], cur) > 0) {
          break;
        }
        if (Math.abs(cur.x) <= 1 && Math.abs(cur.y) <= 1) {
        } else {
          off.x = cur.x + (cur.y >= 0 && (cur.y > 0 || cur.x < 0) ? 1 : -1);
          off.y = cur.y + (cur.x <= 0 && (cur.x < 0 || cur.y < 0) ? 1 : -1);
          if (xprod(constraint[0], off) >= 0) {
            constraint[0].x = off.x;
            constraint[0].y = off.y;
          }
          off.x = cur.x + (cur.y <= 0 && (cur.y < 0 || cur.x < 0) ? 1 : -1);
          off.y = cur.y + (cur.x >= 0 && (cur.x > 0 || cur.y < 0) ? 1 : -1);
          if (xprod(constraint[1], off) <= 0) {
            constraint[1].x = off.x;
            constraint[1].y = off.y;
          }
        }
        k1 = k;
        k = nc[k1];
        if (!cyclic(k, i, k1)) {
          break;
        }
      }
      if (foundk === 0) {
        dk.x = sign2(pt[k].x - pt[k1].x);
        dk.y = sign2(pt[k].y - pt[k1].y);
        cur.x = pt[k1].x - pt[i].x;
        cur.y = pt[k1].y - pt[i].y;
        const a = xprod(constraint[0], cur);
        const b = xprod(constraint[0], dk);
        const c = xprod(constraint[1], cur);
        const d = xprod(constraint[1], dk);
        let j2 = 1e7;
        if (b < 0) {
          j2 = Math.floor(a / -b);
        }
        if (d > 0) {
          j2 = Math.min(j2, Math.floor(-c / d));
        }
        pivk[i] = mod(k1 + j2, n);
      }
    }
    let j = pivk[n - 1];
    path.lon[n - 1] = j;
    for (let i = n - 2; i >= 0; i--) {
      if (cyclic(i + 1, pivk[i], j)) {
        j = pivk[i];
      }
      path.lon[i] = j;
    }
    for (let i = n - 1; cyclic(mod(i + 1, n), j, path.lon[i]); i--) {
      path.lon[i] = j;
    }
  }
  function bestPolygon(path) {
    function penalty3(path2, i2, j2) {
      const n2 = path2.points.length;
      const pt = path2.points;
      const sums = path2.sums;
      let x, y, xy, x2, y2;
      let k, a, b, c, s;
      let px, py, ex, ey;
      let r = 0;
      if (j2 >= n2) {
        j2 -= n2;
        r = 1;
      }
      if (r === 0) {
        x = sums[j2 + 1].x - sums[i2].x;
        y = sums[j2 + 1].y - sums[i2].y;
        x2 = sums[j2 + 1].x2 - sums[i2].x2;
        xy = sums[j2 + 1].xy - sums[i2].xy;
        y2 = sums[j2 + 1].y2 - sums[i2].y2;
        k = j2 + 1 - i2;
      } else {
        x = sums[j2 + 1].x - sums[i2].x + sums[n2].x;
        y = sums[j2 + 1].y - sums[i2].y + sums[n2].y;
        x2 = sums[j2 + 1].x2 - sums[i2].x2 + sums[n2].x2;
        xy = sums[j2 + 1].xy - sums[i2].xy + sums[n2].xy;
        y2 = sums[j2 + 1].y2 - sums[i2].y2 + sums[n2].y2;
        k = j2 + 1 - i2 + n2;
      }
      px = (pt[i2].x + pt[j2].x) / 2 - pt[0].x;
      py = (pt[i2].y + pt[j2].y) / 2 - pt[0].y;
      ey = pt[j2].x - pt[i2].x;
      ex = -(pt[j2].y - pt[i2].y);
      a = (x2 - 2 * x * px) / k + px * px;
      b = (xy - x * py - y * px) / k + px * py;
      c = (y2 - 2 * y * py) / k + py * py;
      s = ex * ex * a + 2 * ex * ey * b + ey * ey * c;
      return Math.sqrt(s);
    }
    const n = path.points.length;
    const pen = new Array(n + 1);
    const prev = new Array(n + 1);
    const clip0 = new Array(n);
    const clip1 = new Array(n + 1);
    const seg0 = new Array(n + 1);
    const seg1 = new Array(n + 1);
    for (let i2 = 0; i2 < n; i2++) {
      let c = mod(path.lon[mod(i2 - 1, n)] - 1, n);
      if (c === i2) {
        c = mod(i2 + 1, n);
      }
      if (c < i2) {
        clip0[i2] = n;
      } else {
        clip0[i2] = c;
      }
    }
    let j = 1;
    for (let i2 = 0; i2 < n; i2++) {
      while (j <= clip0[i2]) {
        clip1[j] = i2;
        j++;
      }
    }
    let i = 0;
    for (j = 0; i < n; j++) {
      seg0[j] = i;
      i = clip0[i];
    }
    seg0[j] = n;
    const m = j;
    i = n;
    for (j = m; j > 0; j--) {
      seg1[j] = i;
      i = clip1[i];
    }
    seg1[0] = 0;
    pen[0] = 0;
    for (j = 1; j <= m; j++) {
      for (i = seg1[j]; i <= seg0[j]; i++) {
        let best = -1;
        for (let k = seg0[j - 1]; k >= clip1[i]; k--) {
          const thispen = penalty3(path, k, i) + pen[k];
          if (best < 0 || thispen < best) {
            prev[i] = k;
            best = thispen;
          }
        }
        pen[i] = best;
      }
    }
    path.m = m;
    path.po = new Array(m);
    for (i = n, j = m - 1; i > 0; j--) {
      i = prev[i];
      path.po[j] = i;
    }
  }
  function adjustVertices(path) {
    function pointslope(path2, i, j, ctr2, dir2) {
      const n2 = path2.points.length;
      const sums = path2.sums;
      let r = 0;
      while (j >= n2) {
        j -= n2;
        r += 1;
      }
      while (i >= n2) {
        i -= n2;
        r -= 1;
      }
      while (j < 0) {
        j += n2;
        r -= 1;
      }
      while (i < 0) {
        i += n2;
        r += 1;
      }
      const x = sums[j + 1].x - sums[i].x + r * sums[n2].x;
      const y = sums[j + 1].y - sums[i].y + r * sums[n2].y;
      const x2 = sums[j + 1].x2 - sums[i].x2 + r * sums[n2].x2;
      const xy = sums[j + 1].xy - sums[i].xy + r * sums[n2].xy;
      const y2 = sums[j + 1].y2 - sums[i].y2 + r * sums[n2].y2;
      const k = j + 1 - i + r * n2;
      ctr2.x = x / k;
      ctr2.y = y / k;
      let a = (x2 - x * x / k) / k;
      const b = (xy - x * y / k) / k;
      let c = (y2 - y * y / k) / k;
      const lambda2 = (a + c + Math.sqrt((a - c) * (a - c) + 4 * b * b)) / 2;
      a -= lambda2;
      c -= lambda2;
      let l;
      if (Math.abs(a) >= Math.abs(c)) {
        l = Math.sqrt(a * a + b * b);
        if (l !== 0) {
          dir2.x = -b / l;
          dir2.y = a / l;
        }
      } else {
        l = Math.sqrt(c * c + b * b);
        if (l !== 0) {
          dir2.x = -c / l;
          dir2.y = b / l;
        }
      }
      if (l === 0) {
        dir2.x = dir2.y = 0;
      }
    }
    const m = path.m;
    const po = path.po;
    const n = path.points.length;
    const pt = path.points;
    const x0 = path.x0;
    const y0 = path.y0;
    const ctr = new Array(m);
    const dir = new Array(m);
    const q = new Array(m);
    const v = [0, 0, 0];
    const s = new Point();
    path.curve = new Curve(m);
    for (let i = 0; i < m; i++) {
      let j = po[mod(i + 1, m)];
      j = mod(j - po[i], n) + po[i];
      ctr[i] = new Point();
      dir[i] = new Point();
      pointslope(path, po[i], j, ctr[i], dir[i]);
    }
    for (let i = 0; i < m; i++) {
      q[i] = new Quad();
      const d = dir[i].x * dir[i].x + dir[i].y * dir[i].y;
      if (d === 0) {
        for (let j = 0; j < 3; j++) {
          for (let k = 0; k < 3; k++) {
            q[i].data[j * 3 + k] = 0;
          }
        }
      } else {
        v[0] = dir[i].y;
        v[1] = -dir[i].x;
        v[2] = -v[1] * ctr[i].y - v[0] * ctr[i].x;
        for (let l = 0; l < 3; l++) {
          for (let k = 0; k < 3; k++) {
            q[i].data[l * 3 + k] = v[l] * v[k] / d;
          }
        }
      }
    }
    const w = new Point();
    for (let i = 0; i < m; i++) {
      const Q = new Quad();
      s.x = pt[po[i]].x - x0;
      s.y = pt[po[i]].y - y0;
      const j = mod(i - 1, m);
      for (let l = 0; l < 3; l++) {
        for (let k = 0; k < 3; k++) {
          Q.data[l * 3 + k] = q[j].at(l, k) + q[i].at(l, k);
        }
      }
      while (true) {
        const det = Q.at(0, 0) * Q.at(1, 1) - Q.at(0, 1) * Q.at(1, 0);
        if (det !== 0) {
          w.x = (-Q.at(0, 2) * Q.at(1, 1) + Q.at(1, 2) * Q.at(0, 1)) / det;
          w.y = (Q.at(0, 2) * Q.at(1, 0) - Q.at(1, 2) * Q.at(0, 0)) / det;
          break;
        }
        if (Q.at(0, 0) > Q.at(1, 1)) {
          v[0] = -Q.at(0, 1);
          v[1] = Q.at(0, 0);
        } else if (Q.at(1, 1)) {
          v[0] = -Q.at(1, 1);
          v[1] = Q.at(1, 0);
        } else {
          v[0] = 1;
          v[1] = 0;
        }
        const d = v[0] * v[0] + v[1] * v[1];
        v[2] = -v[1] * s.y - v[0] * s.x;
        for (let l = 0; l < 3; l++) {
          for (let k = 0; k < 3; k++) {
            Q.data[l * 3 + k] += v[l] * v[k] / d;
          }
        }
      }
      const dx = Math.abs(w.x - s.x);
      const dy = Math.abs(w.y - s.y);
      if (dx <= 0.5 && dy <= 0.5) {
        path.curve.vertex[i] = new Point(w.x + x0, w.y + y0);
        continue;
      }
      let min = quadform(Q, s);
      let xmin = s.x;
      let ymin = s.y;
      if (Q.at(0, 0) !== 0) {
        for (let z = 0; z < 2; z++) {
          w.y = s.y - 0.5 + z;
          w.x = -(Q.at(0, 1) * w.y + Q.at(0, 2)) / Q.at(0, 0);
          const dx2 = Math.abs(w.x - s.x);
          const cand = quadform(Q, w);
          if (dx2 <= 0.5 && cand < min) {
            min = cand;
            xmin = w.x;
            ymin = w.y;
          }
        }
      }
      if (Q.at(1, 1) !== 0) {
        for (let z = 0; z < 2; z++) {
          w.x = s.x - 0.5 + z;
          w.y = -(Q.at(1, 0) * w.x + Q.at(1, 2)) / Q.at(1, 1);
          const dy2 = Math.abs(w.y - s.y);
          const cand = quadform(Q, w);
          if (dy2 <= 0.5 && cand < min) {
            min = cand;
            xmin = w.x;
            ymin = w.y;
          }
        }
      }
      for (let l = 0; l < 2; l++) {
        for (let k = 0; k < 2; k++) {
          w.x = s.x - 0.5 + l;
          w.y = s.y - 0.5 + k;
          const cand = quadform(Q, w);
          if (cand < min) {
            min = cand;
            xmin = w.x;
            ymin = w.y;
          }
        }
      }
      path.curve.vertex[i] = new Point(xmin + x0, ymin + y0);
    }
  }
  function smooth(path, info) {
    const m = path.curve.n;
    const curve = path.curve;
    for (let i = 0; i < m; i++) {
      const j = mod(i + 1, m);
      const k = mod(i + 2, m);
      const p4 = curve.vertex[k].lerp(curve.vertex[j], 0.5);
      const denom = curve.vertex[i].ddenom(curve.vertex[k]);
      let alpha;
      if (denom !== 0) {
        const dd = dpara(curve.vertex[i], curve.vertex[j], curve.vertex[k]) / denom;
        const ddAbs = Math.abs(dd);
        alpha = ddAbs > 1 ? 1 - 1 / ddAbs : 0;
        alpha = alpha / 0.75;
      } else {
        alpha = 4 / 3;
      }
      curve.alpha0[j] = alpha;
      if (alpha >= info.alphamax) {
        curve.tag[j] = "CORNER";
        curve.c[3 * j + 1] = curve.vertex[j];
        curve.c[3 * j + 2] = p4;
      } else {
        if (alpha < 0.55) {
          alpha = 0.55;
        } else if (alpha > 1) {
          alpha = 1;
        }
        const lambda = 0.5 + 0.5 * alpha;
        const p2 = curve.vertex[i].lerp(curve.vertex[j], lambda);
        const p3 = curve.vertex[k].lerp(curve.vertex[j], lambda);
        curve.tag[j] = "CURVE";
        curve.c[3 * j + 0] = p2;
        curve.c[3 * j + 1] = p3;
        curve.c[3 * j + 2] = p4;
      }
      curve.alpha[j] = alpha;
      curve.beta[j] = 0.5;
    }
    curve.alphaCurve = 1;
  }
  function optiCurve(path, info) {
    function opti_penalty(path2, i, j2, res, opttolerance, convc2, areac2) {
      const m2 = path2.curve.n;
      const curve2 = path2.curve;
      const vertex = curve2.vertex;
      if (i === j2) {
        return 1;
      }
      let k = i;
      const i1 = mod(i + 1, m2);
      let k1 = mod(k + 1, m2);
      const conv = convc2[k1];
      if (conv === 0) {
        return 1;
      }
      const d = ddist(vertex[i], vertex[i1]);
      for (k = k1; k !== j2; k = k1) {
        k1 = mod(k + 1, m2);
        const k2 = mod(k + 2, m2);
        if (convc2[k1] !== conv) {
          return 1;
        }
        if (sign2(cprod(vertex[i], vertex[i1], vertex[k1], vertex[k2])) !== conv) {
          return 1;
        }
        if (iprod1(vertex[i], vertex[i1], vertex[k1], vertex[k2]) < d * ddist(vertex[k1], vertex[k2]) * -0.999847695156) {
          return 1;
        }
      }
      const p02 = curve2.c[mod(i, m2) * 3 + 2].copy();
      const p1 = vertex[mod(i + 1, m2)].copy();
      const p2 = vertex[mod(j2, m2)].copy();
      const p3 = curve2.c[mod(j2, m2) * 3 + 2].copy();
      let area2 = areac2[j2] - areac2[i];
      area2 -= dpara(vertex[0], curve2.c[i * 3 + 2], curve2.c[j2 * 3 + 2]) / 2;
      if (i >= j2) {
        area2 += areac2[m2];
      }
      const A1 = dpara(p02, p1, p2);
      const A2 = dpara(p02, p1, p3);
      const A3 = dpara(p02, p2, p3);
      const A4 = A1 + A3 - A2;
      if (A2 === A1) {
        return 1;
      }
      const t2 = A3 / (A3 - A4);
      const s2 = A2 / (A2 - A1);
      const A = A2 * t2 / 2;
      if (A === 0) {
        return 1;
      }
      const R = area2 / A;
      const alpha = 2 - Math.sqrt(4 - R / 0.3);
      res.c[0] = p02.lerp(p1, t2 * alpha);
      res.c[1] = p3.lerp(p2, s2 * alpha);
      res.alpha = alpha;
      res.t = t2;
      res.s = s2;
      const newP1 = res.c[0].copy();
      const newP2 = res.c[1].copy();
      res.pen = 0;
      for (k = mod(i + 1, m2); k !== j2; k = k1) {
        k1 = mod(k + 1, m2);
        const t3 = tangent(p02, newP1, newP2, p3, vertex[k], vertex[k1]);
        if (t3 < -0.5) {
          return 1;
        }
        const pt2 = bezier(t3, p02, newP1, newP2, p3);
        const d2 = ddist(vertex[k], vertex[k1]);
        if (d2 === 0) {
          return 1;
        }
        const d1 = dpara(vertex[k], vertex[k1], pt2) / d2;
        if (Math.abs(d1) > opttolerance) {
          return 1;
        }
        if (iprod(vertex[k], vertex[k1], pt2) < 0 || iprod(vertex[k1], vertex[k], pt2) < 0) {
          return 1;
        }
        res.pen += d1 * d1;
      }
      for (k = i; k !== j2; k = k1) {
        k1 = mod(k + 1, m2);
        const t3 = tangent(p02, newP1, newP2, p3, curve2.c[k * 3 + 2], curve2.c[k1 * 3 + 2]);
        if (t3 < -0.5) {
          return 1;
        }
        const pt2 = bezier(t3, p02, newP1, newP2, p3);
        const d2 = ddist(curve2.c[k * 3 + 2], curve2.c[k1 * 3 + 2]);
        if (d2 === 0) {
          return 1;
        }
        let d1 = dpara(curve2.c[k * 3 + 2], curve2.c[k1 * 3 + 2], pt2) / d2;
        let d22 = dpara(curve2.c[k * 3 + 2], curve2.c[k1 * 3 + 2], vertex[k1]) / d2;
        d22 *= 0.75 * curve2.alpha[k1];
        if (d22 < 0) {
          d1 = -d1;
          d22 = -d22;
        }
        if (d1 < d22 - opttolerance) {
          return 1;
        }
        if (d1 < d22) {
          res.pen += (d1 - d22) * (d1 - d22);
        }
      }
      return 0;
    }
    const curve = path.curve;
    const m = curve.n;
    const vert = curve.vertex;
    const pt = new Array(m + 1);
    const pen = new Array(m + 1);
    const len = new Array(m + 1);
    const opt = new Array(m + 1);
    const convc = new Array(m);
    const areac = new Array(m + 1);
    for (let i = 0; i < m; i++) {
      if (curve.tag[i] === "CURVE") {
        convc[i] = sign2(dpara(vert[mod(i - 1, m)], vert[i], vert[mod(i + 1, m)]));
      } else {
        convc[i] = 0;
      }
    }
    let area = 0;
    areac[0] = 0;
    const p0 = curve.vertex[0];
    for (let i = 0; i < m; i++) {
      const i1 = mod(i + 1, m);
      if (curve.tag[i1] === "CURVE") {
        const alpha = curve.alpha[i1];
        area += 0.3 * alpha * (4 - alpha) * dpara(curve.c[i * 3 + 2], vert[i1], curve.c[i1 * 3 + 2]) / 2;
        area += dpara(p0, curve.c[i * 3 + 2], curve.c[i1 * 3 + 2]) / 2;
      }
      areac[i + 1] = area;
    }
    pt[0] = -1;
    pen[0] = 0;
    len[0] = 0;
    let o = new Opti();
    for (let j2 = 1; j2 <= m; j2++) {
      pt[j2] = j2 - 1;
      pen[j2] = pen[j2 - 1];
      len[j2] = len[j2 - 1] + 1;
      for (let i = j2 - 2; i >= 0; i--) {
        const r = opti_penalty(path, i, mod(j2, m), o, info.opttolerance, convc, areac);
        if (r) {
          break;
        }
        if (len[j2] > len[i] + 1 || len[j2] === len[i] + 1 && pen[j2] > pen[i] + o.pen) {
          pt[j2] = i;
          pen[j2] = pen[i] + o.pen;
          len[j2] = len[i] + 1;
          opt[j2] = o;
          o = new Opti();
        }
      }
    }
    const om = len[m];
    const ocurve = new Curve(om);
    const s = new Array(om);
    const t = new Array(om);
    let j = m;
    for (let i = om - 1; i >= 0; i--) {
      if (pt[j] === j - 1) {
        ocurve.tag[i] = curve.tag[mod(j, m)];
        ocurve.c[i * 3 + 0] = curve.c[mod(j, m) * 3 + 0];
        ocurve.c[i * 3 + 1] = curve.c[mod(j, m) * 3 + 1];
        ocurve.c[i * 3 + 2] = curve.c[mod(j, m) * 3 + 2];
        ocurve.vertex[i] = curve.vertex[mod(j, m)];
        ocurve.alpha[i] = curve.alpha[mod(j, m)];
        ocurve.alpha0[i] = curve.alpha0[mod(j, m)];
        ocurve.beta[i] = curve.beta[mod(j, m)];
        s[i] = t[i] = 1;
      } else {
        ocurve.tag[i] = "CURVE";
        ocurve.c[i * 3 + 0] = opt[j].c[0];
        ocurve.c[i * 3 + 1] = opt[j].c[1];
        ocurve.c[i * 3 + 2] = curve.c[mod(j, m) * 3 + 2];
        ocurve.vertex[i] = curve.c[mod(j, m) * 3 + 2].lerp(vert[mod(j, m)], opt[j].s);
        ocurve.alpha[i] = opt[j].alpha;
        ocurve.alpha0[i] = opt[j].alpha;
        s[i] = opt[j].s;
        t[i] = opt[j].t;
      }
      j = pt[j];
    }
    for (let i = 0; i < om; i++) {
      const i1 = mod(i + 1, om);
      ocurve.beta[i] = s[i] / (s[i] + t[i1]);
    }
    ocurve.alphaCurve = 1;
    path.curve = ocurve;
  }
  var Opti;
  var init_processPath = __esm({
    "node_modules/@cadit-app/potrace-ts/dist/processPath.js"() {
      init_Point();
      init_Curve();
      init_Quad();
      init_Sum();
      init_utils();
      Opti = class {
        constructor() {
          this.pen = 0;
          this.c = [new Point(), new Point()];
          this.t = 0;
          this.s = 0;
          this.alpha = 0;
        }
      };
    }
  });

  // node_modules/@cadit-app/potrace-ts/dist/getSVG.js
  function getSVG(pathList, size = 1, optType) {
    function pathToSvg(curve) {
      function bezier2(i) {
        let b = "C " + (curve.c[i * 3 + 0].x * size).toFixed(3) + " " + (curve.c[i * 3 + 0].y * size).toFixed(3) + ",";
        b += (curve.c[i * 3 + 1].x * size).toFixed(3) + " " + (curve.c[i * 3 + 1].y * size).toFixed(3) + ",";
        b += (curve.c[i * 3 + 2].x * size).toFixed(3) + " " + (curve.c[i * 3 + 2].y * size).toFixed(3) + " ";
        return b;
      }
      function segment(i) {
        let s = "L " + (curve.c[i * 3 + 1].x * size).toFixed(3) + " " + (curve.c[i * 3 + 1].y * size).toFixed(3) + " ";
        s += (curve.c[i * 3 + 2].x * size).toFixed(3) + " " + (curve.c[i * 3 + 2].y * size).toFixed(3) + " ";
        return s;
      }
      const n = curve.n;
      let p = "M" + (curve.c[(n - 1) * 3 + 2].x * size).toFixed(3) + " " + (curve.c[(n - 1) * 3 + 2].y * size).toFixed(3) + " ";
      for (let i = 0; i < n; i++) {
        if (curve.tag[i] === "CURVE") {
          p += bezier2(i);
        } else if (curve.tag[i] === "CORNER") {
          p += segment(i);
        }
      }
      return p;
    }
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    for (const path of pathList) {
      minX = Math.min(minX, path.minX);
      minY = Math.min(minY, path.minY);
      maxX = Math.max(maxX, path.maxX);
      maxY = Math.max(maxY, path.maxY);
    }
    const w = Math.ceil((maxX - minX) * size);
    const h = Math.ceil((maxY - minY) * size);
    let svg = '<svg id="svg" version="1.1" width="' + w + '" height="' + h + '" xmlns="http://www.w3.org/2000/svg">';
    svg += '<path d="';
    for (const path of pathList) {
      svg += pathToSvg(path.curve);
    }
    let strokec, fillc, fillrule;
    if (optType === "curve") {
      strokec = "black";
      fillc = "none";
      fillrule = "";
    } else {
      strokec = "none";
      fillc = "black";
      fillrule = ' fill-rule="evenodd"';
    }
    svg += '" stroke="' + strokec + '" fill="' + fillc + '"' + fillrule + "/></svg>";
    return svg;
  }
  var init_getSVG = __esm({
    "node_modules/@cadit-app/potrace-ts/dist/getSVG.js"() {
    }
  });

  // node_modules/@cadit-app/potrace-ts/dist/index.js
  function traceBitmap(bitmap, options) {
    const opts = { ...DEFAULT_OPTIONS, ...options };
    const pathList = bitmapToPathList(bitmap, opts);
    processPath(pathList, opts);
    return pathList;
  }
  var DEFAULT_OPTIONS;
  var init_dist = __esm({
    "node_modules/@cadit-app/potrace-ts/dist/index.js"() {
      init_utils();
      init_bitmapToPathList();
      init_processPath();
      init_getSVG();
      DEFAULT_OPTIONS = {
        turnpolicy: "right",
        turdsize: 2,
        optcurve: true,
        alphamax: 1,
        opttolerance: 0.2
      };
    }
  });

  // src/ui.ts
  var require_ui = __commonJS({
    "src/ui.ts"() {
      var import_imagetracerjs = __toESM(require_imagetracer_v1_2_6());
      init_dist();
      function requireElement(selector) {
        const element = document.querySelector(selector);
        if (!element) {
          throw new Error(`Missing required UI element: ${selector}`);
        }
        return element;
      }
      var selectionName = requireElement("#selection-name");
      var statusText = requireElement("#status");
      var loadButton = requireElement("#load-button");
      var sourceCanvas = requireElement("#source-canvas");
      var previewWrap = requireElement("#preview-wrap");
      var svgPreview = requireElement("#svg-preview");
      var resetButton = requireElement("#reset-button");
      var traceButton = requireElement("#trace-button");
      var insertButton = requireElement("#insert-button");
      var showPathInput = requireElement("#show-path");
      var showPointsInput = requireElement("#show-points");
      var fadeImageInput = requireElement("#fade-image");
      var invertImageInput = requireElement("#invert-image");
      var blurInput = requireElement("#blur");
      var cleanupInput = requireElement("#cleanup");
      var thresholdInput = requireElement("#threshold");
      var ignoreInput = requireElement("#ignore");
      var smoothnessInput = requireElement("#smoothness");
      var curveInput = requireElement("#curve");
      var monochromeInput = requireElement("#monochrome");
      var splitGridInput = requireElement("#split-grid");
      var gridColsInput = requireElement("#grid-cols");
      var gridRowsInput = requireElement("#grid-rows");
      var loadedLayerName = "Traced icon";
      var currentSvg = "";
      var hasImage = false;
      var sourceBitmap = null;
      var selectedLayerWidth = 0;
      var selectedLayerHeight = 0;
      var css = `
  :root {
    color-scheme: light dark;
    font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    background: var(--figma-color-bg);
    color: var(--figma-color-text);
  }

  * { box-sizing: border-box; }
  body { margin: 0; }

  .shell {
    display: grid;
    grid-template-columns: 272px minmax(0, 1fr);
    grid-template-rows: auto auto 1fr auto;
    grid-template-areas:
      "header preview"
      "selection preview"
      "controls preview"
      "controls footer";
    gap: 16px;
    min-height: 100vh;
    padding: 18px;
  }

  header { grid-area: header; }
  .selection-panel { grid-area: selection; }
  .controls { grid-area: controls; }
  .preview-wrap { grid-area: preview; }
  footer { grid-area: footer; }

  header h1 {
    margin: 0 0 6px;
    font-size: 18px;
    line-height: 24px;
    letter-spacing: 0;
  }

  header p,
  #status {
    margin: 0;
    color: var(--figma-color-text-secondary);
    font-size: 12px;
    line-height: 18px;
  }

  .selection-panel {
    display: grid;
    gap: 8px;
    padding: 12px;
    border: 1px solid var(--figma-color-border);
    border-radius: 8px;
    background: var(--figma-color-bg-secondary);
  }

  .selection-panel strong {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    font-size: 13px;
    line-height: 18px;
  }

  .preview-wrap {
    border: 1px solid var(--figma-color-border);
    border-radius: 8px;
    overflow: hidden;
    align-self: stretch;
  }

  .preview-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 8px 10px;
    border-bottom: 1px solid var(--figma-color-border);
  }

  .label {
    color: var(--figma-color-text-secondary);
    font-size: 11px;
    background: var(--figma-color-bg);
    width: fit-content;
    padding: 2px 5px;
    border-radius: 4px;
  }

  .overlay-preview {
    position: relative;
    display: grid;
    place-items: center;
    min-height: 420px;
    padding: 12px;
    background:
      linear-gradient(45deg, var(--figma-color-bg-secondary) 25%, transparent 25%),
      linear-gradient(-45deg, var(--figma-color-bg-secondary) 25%, transparent 25%),
      linear-gradient(45deg, transparent 75%, var(--figma-color-bg-secondary) 75%),
      linear-gradient(-45deg, transparent 75%, var(--figma-color-bg-secondary) 75%);
    background-size: 16px 16px;
    background-position: 0 0, 0 8px, 8px -8px, -8px 0;
  }

  canvas {
    display: block;
    width: 100%;
    height: 420px;
    object-fit: contain;
  }

  .svg-preview {
    position: absolute;
    inset: 12px;
    display: grid;
    place-items: center;
    pointer-events: none;
  }

  .svg-preview svg {
    display: block;
    width: 100%;
    height: 420px;
    overflow: visible;
  }

  .svg-preview path {
    fill: none !important;
    stroke: #ff1f1f !important;
    stroke-width: 1.6 !important;
    vector-effect: non-scaling-stroke;
  }

  .trace-point {
    fill: #315cff;
    stroke: #ffffff;
    stroke-width: 0.8;
    vector-effect: non-scaling-stroke;
  }

  .controls {
    display: grid;
    gap: 12px;
  }

  .controls label {
    display: grid;
    gap: 6px;
    color: var(--figma-color-text-secondary);
    font-size: 12px;
  }

  input[type="range"] {
    width: 100%;
    accent-color: var(--figma-color-bg-brand);
  }

  input[type="number"] {
    width: 100%;
    height: 30px;
    border: 1px solid var(--figma-color-border);
    border-radius: 6px;
    color: var(--figma-color-text);
    background: var(--figma-color-bg);
    padding: 0 8px;
    font: inherit;
    font-size: 12px;
  }

  .grid-controls {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
  }

  .checkbox {
    display: flex !important;
    grid-template-columns: none;
    flex-direction: row;
    align-items: center;
    color: var(--figma-color-text);
  }

  .checkbox input {
    margin: 0;
  }

  footer {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
  }

  button {
    height: 34px;
    border: 1px solid var(--figma-color-border);
    border-radius: 6px;
    color: var(--figma-color-text);
    background: var(--figma-color-bg);
    font: inherit;
    font-size: 12px;
    font-weight: 600;
    cursor: pointer;
  }

  button:disabled {
    color: var(--figma-color-text-disabled);
    cursor: default;
  }

  #reset-button {
    height: auto;
    border: 0;
    color: var(--figma-color-text-brand);
    background: transparent;
    padding: 0;
  }

  #load-button,
  #insert-button:not(:disabled) {
    color: var(--figma-color-text-onbrand);
    border-color: var(--figma-color-bg-brand);
    background: var(--figma-color-bg-brand);
  }

  @media (max-width: 560px) {
    .shell {
      display: flex;
      flex-direction: column;
    }

    .overlay-preview {
      min-height: 240px;
    }

    canvas,
    .svg-preview svg {
      height: 240px;
    }
  }
`;
      document.head.appendChild(Object.assign(document.createElement("style"), { textContent: css }));
      function getOptions() {
        const smoothness = Number(smoothnessInput.value);
        const curve = Number(curveInput.value);
        const monochrome = monochromeInput.checked;
        return {
          ltres: Math.max(0.1, smoothness / 10),
          qtres: Math.max(0.1, curve),
          pathomit: Number(ignoreInput.value),
          numberofcolors: monochrome ? 2 : 8,
          colorquantcycles: 3,
          scale: 1,
          strokewidth: 0,
          blurradius: 0,
          blurdelta: 20,
          colorsampling: 2,
          pal: monochrome ? [
            { r: 0, g: 0, b: 0, a: 255 },
            { r: 255, g: 255, b: 255, a: 0 }
          ] : void 0
        };
      }
      function setStatus(message) {
        statusText.textContent = message;
      }
      function requestSelectedLayer() {
        loadButton.disabled = true;
        setStatus("Loading selected layer...");
        parent.postMessage({ pluginMessage: { type: "request-selected-image" } }, "*");
      }
      async function loadSelectedImage(message) {
        loadedLayerName = `${message.name} vector`;
        selectedLayerWidth = message.width;
        selectedLayerHeight = message.height;
        const bytes = message.bytes.slice();
        const blob = new Blob([bytes], { type: "image/png" });
        sourceBitmap = await createImageBitmap(blob);
        const maxSide = 2048;
        const scale = Math.min(1, maxSide / Math.max(sourceBitmap.width, sourceBitmap.height));
        sourceCanvas.width = Math.max(1, Math.round(sourceBitmap.width * scale));
        sourceCanvas.height = Math.max(1, Math.round(sourceBitmap.height * scale));
        previewWrap.hidden = false;
        hasImage = true;
        currentSvg = "";
        svgPreview.innerHTML = "";
        traceButton.disabled = false;
        insertButton.disabled = true;
        loadButton.disabled = false;
        setStatus(`Loaded ${Math.round(message.width)} x ${Math.round(message.height)} layer.`);
        traceCurrentImage();
      }
      function drawSourceForTrace() {
        if (!sourceBitmap) {
          throw new Error("No selected layer loaded.");
        }
        const context = sourceCanvas.getContext("2d", { willReadFrequently: true });
        if (!context) {
          throw new Error("Could not read selected layer pixels.");
        }
        context.save();
        context.clearRect(0, 0, sourceCanvas.width, sourceCanvas.height);
        context.filter = Number(blurInput.value) > 0 ? `blur(${blurInput.value}px)` : "none";
        context.drawImage(sourceBitmap, 0, 0, sourceCanvas.width, sourceCanvas.height);
        context.restore();
        const imageData = context.getImageData(0, 0, sourceCanvas.width, sourceCanvas.height);
        const threshold = Number(thresholdInput.value);
        const invert = invertImageInput.checked;
        if (monochromeInput.checked || invert) {
          for (let index = 0; index < imageData.data.length; index += 4) {
            const red = imageData.data[index];
            const green = imageData.data[index + 1];
            const blue = imageData.data[index + 2];
            const alpha = imageData.data[index + 3];
            const luminance = 0.299 * red + 0.587 * green + 0.114 * blue;
            const isInk = invert ? luminance > threshold : luminance < threshold;
            imageData.data[index] = isInk ? 0 : 255;
            imageData.data[index + 1] = isInk ? 0 : 255;
            imageData.data[index + 2] = isInk ? 0 : 255;
            imageData.data[index + 3] = isInk ? alpha : 0;
          }
          cleanBinaryImageData(imageData, Number(cleanupInput.value));
          context.putImageData(imageData, 0, 0);
        }
        sourceCanvas.style.opacity = fadeImageInput.checked ? "0.28" : "1";
        return imageData;
      }
      function cleanBinaryImageData(imageData, iterations) {
        const width = imageData.width;
        const height = imageData.height;
        const pixelCount = width * height;
        let mask = new Uint8Array(pixelCount);
        for (let pixel = 0; pixel < pixelCount; pixel += 1) {
          const offset = pixel * 4;
          mask[pixel] = imageData.data[offset + 3] > 0 && imageData.data[offset] < 128 ? 1 : 0;
        }
        for (let pass = 0; pass < iterations; pass += 1) {
          const next = new Uint8Array(pixelCount);
          for (let y = 0; y < height; y += 1) {
            for (let x = 0; x < width; x += 1) {
              let inkNeighbors = 0;
              for (let ny = -1; ny <= 1; ny += 1) {
                for (let nx = -1; nx <= 1; nx += 1) {
                  const px = x + nx;
                  const py = y + ny;
                  if (px < 0 || px >= width || py < 0 || py >= height) {
                    continue;
                  }
                  inkNeighbors += mask[py * width + px];
                }
              }
              next[y * width + x] = inkNeighbors >= 5 ? 1 : 0;
            }
          }
          mask = next;
        }
        for (let pixel = 0; pixel < pixelCount; pixel += 1) {
          const offset = pixel * 4;
          const ink = mask[pixel] === 1;
          imageData.data[offset] = ink ? 0 : 255;
          imageData.data[offset + 1] = ink ? 0 : 255;
          imageData.data[offset + 2] = ink ? 0 : 255;
          imageData.data[offset + 3] = ink ? 255 : 0;
        }
      }
      function extractPoints(svg) {
        if (!showPointsInput.checked) {
          return "";
        }
        const points = [];
        const pathRegex = /<path[^>]* d="([^"]+)"/g;
        let match;
        while (match = pathRegex.exec(svg)) {
          const numbers = match[1].match(/-?\d*\.?\d+(?:e[-+]?\d+)?/gi)?.map(Number) ?? [];
          for (let index = 0; index < numbers.length - 1; index += 2) {
            points.push(`<circle class="trace-point" cx="${numbers[index]}" cy="${numbers[index + 1]}" r="1.7" />`);
          }
        }
        return points.join("");
      }
      function renderOverlay(svg) {
        if (!showPathInput.checked && !showPointsInput.checked) {
          svgPreview.innerHTML = "";
          return;
        }
        const parser = new DOMParser();
        const documentSvg = parser.parseFromString(svg, "image/svg+xml").documentElement;
        const viewBox = documentSvg.getAttribute("viewBox") ?? `0 0 ${documentSvg.getAttribute("width") ?? sourceCanvas.width} ${documentSvg.getAttribute("height") ?? sourceCanvas.height}`;
        const points = extractPoints(svg);
        const pathMarkup = showPathInput.checked ? svg.replace(/<svg[^>]*>|<\/svg>/g, "") : "";
        svgPreview.innerHTML = `<svg viewBox="${viewBox}" xmlns="http://www.w3.org/2000/svg">${pathMarkup}${points}</svg>`;
      }
      function buildPotraceSvg(imageData, mode) {
        return buildPotraceSvgFromImageData(
          imageData,
          mode === "insert" ? Math.max(1, selectedLayerWidth) : sourceCanvas.width,
          mode === "insert" ? Math.max(1, selectedLayerHeight) : sourceCanvas.height
        );
      }
      function buildPotraceSvgFromImageData(imageData, width, height) {
        const threshold = Number(thresholdInput.value);
        const bitmap = imageDataToBitmap(imageData, threshold, !invertImageInput.checked);
        const paths = traceBitmap(bitmap, {
          turnpolicy: "minority",
          turdsize: Number(ignoreInput.value),
          optcurve: true,
          alphamax: Number(smoothnessInput.value) / 10,
          opttolerance: Number(curveInput.value)
        });
        const tracedSvg = getSVG(paths, 1, "fill");
        const path = tracedSvg.match(/<path[^>]* d="([^"]+)"/)?.[1] ?? "";
        return `<svg width="${width}" height="${height}" viewBox="0 0 ${imageData.width} ${imageData.height}" xmlns="http://www.w3.org/2000/svg"><path d="${path}" fill="black" fill-rule="evenodd"/></svg>`;
      }
      function traceCurrentImage() {
        if (!hasImage) {
          return;
        }
        const imageData = drawSourceForTrace();
        if (monochromeInput.checked) {
          const previewSvg = buildPotraceSvg(imageData, "preview");
          currentSvg = buildPotraceSvg(imageData, "insert");
          renderOverlay(previewSvg);
        } else {
          currentSvg = import_imagetracerjs.default.imagedataToSVG(imageData, getOptions());
          renderOverlay(currentSvg);
        }
        insertButton.disabled = false;
        setStatus("Trace ready.");
      }
      function insertSvg() {
        if (!currentSvg) {
          return;
        }
        if (splitGridInput.checked && monochromeInput.checked) {
          const splitSvgs = buildSplitGridSvgs();
          parent.postMessage(
            {
              pluginMessage: {
                type: "insert-svgs",
                svgs: splitSvgs
              }
            },
            "*"
          );
          return;
        }
        parent.postMessage(
          {
            pluginMessage: {
              type: "insert-svg",
              svg: currentSvg,
              name: loadedLayerName
            }
          },
          "*"
        );
      }
      function buildSplitGridSvgs() {
        const cols = clampInteger(Number(gridColsInput.value), 1, 12);
        const rows = clampInteger(Number(gridRowsInput.value), 1, 12);
        const imageData = drawSourceForTrace();
        const cellWidth = Math.floor(imageData.width / cols);
        const cellHeight = Math.floor(imageData.height / rows);
        const layerCellWidth = Math.max(1, selectedLayerWidth / cols);
        const layerCellHeight = Math.max(1, selectedLayerHeight / rows);
        const svgs = [];
        for (let row = 0; row < rows; row += 1) {
          for (let col = 0; col < cols; col += 1) {
            const x = col * cellWidth;
            const y = row * cellHeight;
            const width = col === cols - 1 ? imageData.width - x : cellWidth;
            const height = row === rows - 1 ? imageData.height - y : cellHeight;
            const crop = cropImageData(imageData, x, y, width, height);
            svgs.push({
              svg: buildPotraceSvgFromImageData(crop, layerCellWidth, layerCellHeight),
              name: `${loadedLayerName} ${row + 1}-${col + 1}`,
              x: col * layerCellWidth,
              y: row * layerCellHeight
            });
          }
        }
        return svgs;
      }
      function cropImageData(imageData, x, y, width, height) {
        const crop = new ImageData(width, height);
        for (let row = 0; row < height; row += 1) {
          const sourceStart = ((y + row) * imageData.width + x) * 4;
          const sourceEnd = sourceStart + width * 4;
          const targetStart = row * width * 4;
          crop.data.set(imageData.data.slice(sourceStart, sourceEnd), targetStart);
        }
        return crop;
      }
      function clampInteger(value, min, max) {
        if (!Number.isFinite(value)) {
          return min;
        }
        return Math.max(min, Math.min(max, Math.round(value)));
      }
      window.onmessage = (event) => {
        const message = event.data.pluginMessage;
        if (!message) {
          return;
        }
        if (message.type === "selection-changed") {
          selectionName.textContent = message.count === 0 ? "No layer selected" : message.count === 1 ? message.name : `${message.count} layers selected`;
          return;
        }
        if (message.type === "selection-error") {
          loadButton.disabled = false;
          setStatus(message.message);
          return;
        }
        loadSelectedImage(message).catch((error) => {
          loadButton.disabled = false;
          const reason = error instanceof Error ? error.message : "Selected layer load failed.";
          setStatus(reason);
        });
      };
      loadButton.addEventListener("click", requestSelectedLayer);
      resetButton.addEventListener("click", () => {
        showPathInput.checked = true;
        showPointsInput.checked = false;
        fadeImageInput.checked = false;
        invertImageInput.checked = false;
        blurInput.value = "1";
        cleanupInput.value = "1";
        thresholdInput.value = "128";
        ignoreInput.value = "2";
        smoothnessInput.value = "6";
        curveInput.value = "0.6";
        monochromeInput.checked = true;
        splitGridInput.checked = false;
        gridColsInput.value = "4";
        gridRowsInput.value = "4";
        if (hasImage) {
          traceCurrentImage();
        }
      });
      traceButton.addEventListener("click", traceCurrentImage);
      insertButton.addEventListener("click", insertSvg);
      for (const input of [
        showPathInput,
        showPointsInput,
        fadeImageInput,
        invertImageInput,
        blurInput,
        cleanupInput,
        thresholdInput,
        ignoreInput,
        smoothnessInput,
        curveInput,
        monochromeInput,
        splitGridInput,
        gridColsInput,
        gridRowsInput
      ]) {
        input.addEventListener("input", () => {
          if (hasImage) {
            traceCurrentImage();
          }
        });
      }
      requestSelectedLayer();
    }
  });
  require_ui();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vbm9kZV9tb2R1bGVzL2ltYWdldHJhY2VyanMvaW1hZ2V0cmFjZXJfdjEuMi42LmpzIiwgIi4uL25vZGVfbW9kdWxlcy9AY2FkaXQtYXBwL3BvdHJhY2UtdHMvc3JjL1BvaW50LnRzIiwgIi4uL25vZGVfbW9kdWxlcy9AY2FkaXQtYXBwL3BvdHJhY2UtdHMvc3JjL0JpdG1hcC50cyIsICIuLi9ub2RlX21vZHVsZXMvQGNhZGl0LWFwcC9wb3RyYWNlLXRzL3NyYy91dGlscy50cyIsICIuLi9ub2RlX21vZHVsZXMvQGNhZGl0LWFwcC9wb3RyYWNlLXRzL3NyYy9QYXRoLnRzIiwgIi4uL25vZGVfbW9kdWxlcy9AY2FkaXQtYXBwL3BvdHJhY2UtdHMvc3JjL2JpdG1hcFRvUGF0aExpc3QudHMiLCAiLi4vbm9kZV9tb2R1bGVzL0BjYWRpdC1hcHAvcG90cmFjZS10cy9zcmMvQ3VydmUudHMiLCAiLi4vbm9kZV9tb2R1bGVzL0BjYWRpdC1hcHAvcG90cmFjZS10cy9zcmMvUXVhZC50cyIsICIuLi9ub2RlX21vZHVsZXMvQGNhZGl0LWFwcC9wb3RyYWNlLXRzL3NyYy9TdW0udHMiLCAiLi4vbm9kZV9tb2R1bGVzL0BjYWRpdC1hcHAvcG90cmFjZS10cy9zcmMvcHJvY2Vzc1BhdGgudHMiLCAiLi4vbm9kZV9tb2R1bGVzL0BjYWRpdC1hcHAvcG90cmFjZS10cy9zcmMvZ2V0U1ZHLnRzIiwgIi4uL25vZGVfbW9kdWxlcy9AY2FkaXQtYXBwL3BvdHJhY2UtdHMvc3JjL2luZGV4LnRzIiwgIi4uL3NyYy91aS50cyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsiLypcblx0aW1hZ2V0cmFjZXIuanMgdmVyc2lvbiAxLjIuNlxuXHRTaW1wbGUgcmFzdGVyIGltYWdlIHRyYWNlciBhbmQgdmVjdG9yaXplciB3cml0dGVuIGluIEphdmFTY3JpcHQuXG5cdGFuZHJhc0BqYW5rb3ZpY3MubmV0XG4qL1xuXG4vKlxuXG5UaGUgVW5saWNlbnNlIC8gUFVCTElDIERPTUFJTlxuXG5UaGlzIGlzIGZyZWUgYW5kIHVuZW5jdW1iZXJlZCBzb2Z0d2FyZSByZWxlYXNlZCBpbnRvIHRoZSBwdWJsaWMgZG9tYWluLlxuXG5BbnlvbmUgaXMgZnJlZSB0byBjb3B5LCBtb2RpZnksIHB1Ymxpc2gsIHVzZSwgY29tcGlsZSwgc2VsbCwgb3JcbmRpc3RyaWJ1dGUgdGhpcyBzb2Z0d2FyZSwgZWl0aGVyIGluIHNvdXJjZSBjb2RlIGZvcm0gb3IgYXMgYSBjb21waWxlZFxuYmluYXJ5LCBmb3IgYW55IHB1cnBvc2UsIGNvbW1lcmNpYWwgb3Igbm9uLWNvbW1lcmNpYWwsIGFuZCBieSBhbnlcbm1lYW5zLlxuXG5JbiBqdXJpc2RpY3Rpb25zIHRoYXQgcmVjb2duaXplIGNvcHlyaWdodCBsYXdzLCB0aGUgYXV0aG9yIG9yIGF1dGhvcnNcbm9mIHRoaXMgc29mdHdhcmUgZGVkaWNhdGUgYW55IGFuZCBhbGwgY29weXJpZ2h0IGludGVyZXN0IGluIHRoZVxuc29mdHdhcmUgdG8gdGhlIHB1YmxpYyBkb21haW4uIFdlIG1ha2UgdGhpcyBkZWRpY2F0aW9uIGZvciB0aGUgYmVuZWZpdFxub2YgdGhlIHB1YmxpYyBhdCBsYXJnZSBhbmQgdG8gdGhlIGRldHJpbWVudCBvZiBvdXIgaGVpcnMgYW5kXG5zdWNjZXNzb3JzLiBXZSBpbnRlbmQgdGhpcyBkZWRpY2F0aW9uIHRvIGJlIGFuIG92ZXJ0IGFjdCBvZlxucmVsaW5xdWlzaG1lbnQgaW4gcGVycGV0dWl0eSBvZiBhbGwgcHJlc2VudCBhbmQgZnV0dXJlIHJpZ2h0cyB0byB0aGlzXG5zb2Z0d2FyZSB1bmRlciBjb3B5cmlnaHQgbGF3LlxuXG5USEUgU09GVFdBUkUgSVMgUFJPVklERUQgXCJBUyBJU1wiLCBXSVRIT1VUIFdBUlJBTlRZIE9GIEFOWSBLSU5ELFxuRVhQUkVTUyBPUiBJTVBMSUVELCBJTkNMVURJTkcgQlVUIE5PVCBMSU1JVEVEIFRPIFRIRSBXQVJSQU5USUVTIE9GXG5NRVJDSEFOVEFCSUxJVFksIEZJVE5FU1MgRk9SIEEgUEFSVElDVUxBUiBQVVJQT1NFIEFORCBOT05JTkZSSU5HRU1FTlQuXG5JTiBOTyBFVkVOVCBTSEFMTCBUSEUgQVVUSE9SUyBCRSBMSUFCTEUgRk9SIEFOWSBDTEFJTSwgREFNQUdFUyBPUlxuT1RIRVIgTElBQklMSVRZLCBXSEVUSEVSIElOIEFOIEFDVElPTiBPRiBDT05UUkFDVCwgVE9SVCBPUiBPVEhFUldJU0UsXG5BUklTSU5HIEZST00sIE9VVCBPRiBPUiBJTiBDT05ORUNUSU9OIFdJVEggVEhFIFNPRlRXQVJFIE9SIFRIRSBVU0UgT1Jcbk9USEVSIERFQUxJTkdTIElOIFRIRSBTT0ZUV0FSRS5cblxuRm9yIG1vcmUgaW5mb3JtYXRpb24sIHBsZWFzZSByZWZlciB0byBodHRwOi8vdW5saWNlbnNlLm9yZy9cblxuKi9cblxuKGZ1bmN0aW9uKCl7ICd1c2Ugc3RyaWN0JztcblxuZnVuY3Rpb24gSW1hZ2VUcmFjZXIoKXtcblx0dmFyIF90aGlzID0gdGhpcztcblxuXHR0aGlzLnZlcnNpb25udW1iZXIgPSAnMS4yLjYnLFxuXHRcblx0Ly8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vXG5cdC8vXG5cdC8vICBBUElcblx0Ly9cblx0Ly8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vXG5cdFxuXHQvLyBMb2FkaW5nIGFuIGltYWdlIGZyb20gYSBVUkwsIHRyYWNpbmcgd2hlbiBsb2FkZWQsXG5cdC8vIHRoZW4gZXhlY3V0aW5nIGNhbGxiYWNrIHdpdGggdGhlIHNjYWxlZCBzdmcgc3RyaW5nIGFzIGFyZ3VtZW50XG5cdHRoaXMuaW1hZ2VUb1NWRyA9IGZ1bmN0aW9uKCB1cmwsIGNhbGxiYWNrLCBvcHRpb25zICl7XG5cdFx0b3B0aW9ucyA9IF90aGlzLmNoZWNrb3B0aW9ucyhvcHRpb25zKTtcblx0XHQvLyBsb2FkaW5nIGltYWdlLCB0cmFjaW5nIGFuZCBjYWxsYmFja1xuXHRcdF90aGlzLmxvYWRJbWFnZShcblx0XHRcdHVybCxcblx0XHRcdGZ1bmN0aW9uKGNhbnZhcyl7XG5cdFx0XHRcdGNhbGxiYWNrKFxuXHRcdFx0XHRcdF90aGlzLmltYWdlZGF0YVRvU1ZHKCBfdGhpcy5nZXRJbWdkYXRhKGNhbnZhcyksIG9wdGlvbnMgKVxuXHRcdFx0XHQpO1xuXHRcdFx0fSxcblx0XHRcdG9wdGlvbnNcblx0XHQpO1xuXHR9LC8vIEVuZCBvZiBpbWFnZVRvU1ZHKClcblx0XG5cdC8vIFRyYWNpbmcgaW1hZ2VkYXRhLCB0aGVuIHJldHVybmluZyB0aGUgc2NhbGVkIHN2ZyBzdHJpbmdcblx0dGhpcy5pbWFnZWRhdGFUb1NWRyA9IGZ1bmN0aW9uKCBpbWdkLCBvcHRpb25zICl7XG5cdFx0b3B0aW9ucyA9IF90aGlzLmNoZWNrb3B0aW9ucyhvcHRpb25zKTtcblx0XHQvLyB0cmFjaW5nIGltYWdlZGF0YVxuXHRcdHZhciB0ZCA9IF90aGlzLmltYWdlZGF0YVRvVHJhY2VkYXRhKCBpbWdkLCBvcHRpb25zICk7XG5cdFx0Ly8gcmV0dXJuaW5nIFNWRyBzdHJpbmdcblx0XHRyZXR1cm4gX3RoaXMuZ2V0c3Znc3RyaW5nKHRkLCBvcHRpb25zKTtcblx0fSwvLyBFbmQgb2YgaW1hZ2VkYXRhVG9TVkcoKVxuXHRcblx0Ly8gTG9hZGluZyBhbiBpbWFnZSBmcm9tIGEgVVJMLCB0cmFjaW5nIHdoZW4gbG9hZGVkLFxuXHQvLyB0aGVuIGV4ZWN1dGluZyBjYWxsYmFjayB3aXRoIHRyYWNlZGF0YSBhcyBhcmd1bWVudFxuXHR0aGlzLmltYWdlVG9UcmFjZWRhdGEgPSBmdW5jdGlvbiggdXJsLCBjYWxsYmFjaywgb3B0aW9ucyApe1xuXHRcdG9wdGlvbnMgPSBfdGhpcy5jaGVja29wdGlvbnMob3B0aW9ucyk7XG5cdFx0Ly8gbG9hZGluZyBpbWFnZSwgdHJhY2luZyBhbmQgY2FsbGJhY2tcblx0XHRfdGhpcy5sb2FkSW1hZ2UoXG5cdFx0XHRcdHVybCxcblx0XHRcdFx0ZnVuY3Rpb24oY2FudmFzKXtcblx0XHRcdFx0XHRjYWxsYmFjayhcblx0XHRcdFx0XHRcdF90aGlzLmltYWdlZGF0YVRvVHJhY2VkYXRhKCBfdGhpcy5nZXRJbWdkYXRhKGNhbnZhcyksIG9wdGlvbnMgKVxuXHRcdFx0XHRcdCk7XG5cdFx0XHRcdH0sXG5cdFx0XHRcdG9wdGlvbnNcblx0XHQpO1xuXHR9LC8vIEVuZCBvZiBpbWFnZVRvVHJhY2VkYXRhKClcblx0XG5cdC8vIFRyYWNpbmcgaW1hZ2VkYXRhLCB0aGVuIHJldHVybmluZyB0cmFjZWRhdGEgKGxheWVycyB3aXRoIHBhdGhzLCBwYWxldHRlLCBpbWFnZSBzaXplKVxuXHR0aGlzLmltYWdlZGF0YVRvVHJhY2VkYXRhID0gZnVuY3Rpb24oIGltZ2QsIG9wdGlvbnMgKXtcblx0XHRvcHRpb25zID0gX3RoaXMuY2hlY2tvcHRpb25zKG9wdGlvbnMpO1xuXHRcdFxuXHRcdC8vIDEuIENvbG9yIHF1YW50aXphdGlvblxuXHRcdHZhciBpaSA9IF90aGlzLmNvbG9ycXVhbnRpemF0aW9uKCBpbWdkLCBvcHRpb25zICk7XG5cdFx0XG5cdFx0aWYob3B0aW9ucy5sYXllcmluZyA9PT0gMCl7Ly8gU2VxdWVudGlhbCBsYXllcmluZ1xuXHRcdFx0XG5cdFx0XHQvLyBjcmVhdGUgdHJhY2VkYXRhIG9iamVjdFxuXHRcdFx0dmFyIHRyYWNlZGF0YSA9IHtcblx0XHRcdFx0bGF5ZXJzIDogW10sXG5cdFx0XHRcdHBhbGV0dGUgOiBpaS5wYWxldHRlLFxuXHRcdFx0XHR3aWR0aCA6IGlpLmFycmF5WzBdLmxlbmd0aC0yLFxuXHRcdFx0XHRoZWlnaHQgOiBpaS5hcnJheS5sZW5ndGgtMlxuXHRcdFx0fTtcblx0XHRcdFxuXHRcdFx0Ly8gTG9vcCB0byB0cmFjZSBlYWNoIGNvbG9yIGxheWVyXG5cdFx0XHRmb3IodmFyIGNvbG9ybnVtPTA7IGNvbG9ybnVtPGlpLnBhbGV0dGUubGVuZ3RoOyBjb2xvcm51bSsrKXtcblx0XHRcdFx0XG5cdFx0XHRcdC8vIGxheWVyaW5nc3RlcCAtPiBwYXRoc2NhbiAtPiBpbnRlcm5vZGVzIC0+IGJhdGNodHJhY2VwYXRoc1xuXHRcdFx0XHR2YXIgdHJhY2VkbGF5ZXIgPVxuXHRcdFx0XHRcdF90aGlzLmJhdGNodHJhY2VwYXRocyhcblx0XHRcdFx0XHRcdFx0XG5cdFx0XHRcdFx0XHRfdGhpcy5pbnRlcm5vZGVzKFxuXHRcdFx0XHRcdFx0XHRcdFxuXHRcdFx0XHRcdFx0XHRfdGhpcy5wYXRoc2Nhbihcblx0XHRcdFx0XHRcdFx0XHRfdGhpcy5sYXllcmluZ3N0ZXAoIGlpLCBjb2xvcm51bSApLFxuXHRcdFx0XHRcdFx0XHRcdG9wdGlvbnMucGF0aG9taXRcblx0XHRcdFx0XHRcdFx0KSxcblx0XHRcdFx0XHRcdFx0XG5cdFx0XHRcdFx0XHRcdG9wdGlvbnNcblx0XHRcdFx0XHRcdFx0XG5cdFx0XHRcdFx0XHQpLFxuXHRcdFx0XHRcdFx0XG5cdFx0XHRcdFx0XHRvcHRpb25zLmx0cmVzLFxuXHRcdFx0XHRcdFx0b3B0aW9ucy5xdHJlc1xuXHRcdFx0XHRcdFx0XG5cdFx0XHRcdFx0KTtcblx0XHRcdFx0XG5cdFx0XHRcdC8vIGFkZGluZyB0cmFjZWQgbGF5ZXJcblx0XHRcdFx0dHJhY2VkYXRhLmxheWVycy5wdXNoKHRyYWNlZGxheWVyKTtcblx0XHRcdFx0XG5cdFx0XHR9Ly8gRW5kIG9mIGNvbG9yIGxvb3Bcblx0XHRcdFxuXHRcdH1lbHNley8vIFBhcmFsbGVsIGxheWVyaW5nXG5cdFx0XHQvLyAyLiBMYXllciBzZXBhcmF0aW9uIGFuZCBlZGdlIGRldGVjdGlvblxuXHRcdFx0dmFyIGxzID0gX3RoaXMubGF5ZXJpbmcoIGlpICk7XG5cdFx0XHRcblx0XHRcdC8vIE9wdGlvbmFsIGVkZ2Ugbm9kZSB2aXN1YWxpemF0aW9uXG5cdFx0XHRpZihvcHRpb25zLmxheWVyY29udGFpbmVyaWQpeyBfdGhpcy5kcmF3TGF5ZXJzKCBscywgX3RoaXMuc3BlY3BhbGV0dGUsIG9wdGlvbnMuc2NhbGUsIG9wdGlvbnMubGF5ZXJjb250YWluZXJpZCApOyB9XG5cdFx0XHRcblx0XHRcdC8vIDMuIEJhdGNoIHBhdGhzY2FuXG5cdFx0XHR2YXIgYnBzID0gX3RoaXMuYmF0Y2hwYXRoc2NhbiggbHMsIG9wdGlvbnMucGF0aG9taXQgKTtcblx0XHRcdFxuXHRcdFx0Ly8gNC4gQmF0Y2ggaW50ZXJwb2xsYXRpb25cblx0XHRcdHZhciBiaXMgPSBfdGhpcy5iYXRjaGludGVybm9kZXMoIGJwcywgb3B0aW9ucyApO1xuXHRcdFx0XG5cdFx0XHQvLyA1LiBCYXRjaCB0cmFjaW5nIGFuZCBjcmVhdGluZyB0cmFjZWRhdGEgb2JqZWN0XG5cdFx0XHR2YXIgdHJhY2VkYXRhID0ge1xuXHRcdFx0XHRsYXllcnMgOiBfdGhpcy5iYXRjaHRyYWNlbGF5ZXJzKCBiaXMsIG9wdGlvbnMubHRyZXMsIG9wdGlvbnMucXRyZXMgKSxcblx0XHRcdFx0cGFsZXR0ZSA6IGlpLnBhbGV0dGUsXG5cdFx0XHRcdHdpZHRoIDogaW1nZC53aWR0aCxcblx0XHRcdFx0aGVpZ2h0IDogaW1nZC5oZWlnaHRcblx0XHRcdH07XG5cdFx0XHRcblx0XHR9Ly8gRW5kIG9mIHBhcmFsbGVsIGxheWVyaW5nXG5cdFx0XG5cdFx0Ly8gcmV0dXJuIHRyYWNlZGF0YVxuXHRcdHJldHVybiB0cmFjZWRhdGE7XG5cdFx0XG5cdH0sLy8gRW5kIG9mIGltYWdlZGF0YVRvVHJhY2VkYXRhKClcblx0XG5cdHRoaXMub3B0aW9ucHJlc2V0cyA9IHtcblx0XHQnZGVmYXVsdCc6IHtcblx0XHRcdFxuXHRcdFx0Ly8gVHJhY2luZ1xuXHRcdFx0Y29yc2VuYWJsZWQgOiBmYWxzZSxcblx0XHRcdGx0cmVzIDogMSxcblx0XHRcdHF0cmVzIDogMSxcblx0XHRcdHBhdGhvbWl0IDogOCxcblx0XHRcdHJpZ2h0YW5nbGVlbmhhbmNlIDogdHJ1ZSxcblx0XHRcdFxuXHRcdFx0Ly8gQ29sb3IgcXVhbnRpemF0aW9uXG5cdFx0XHRjb2xvcnNhbXBsaW5nIDogMixcblx0XHRcdG51bWJlcm9mY29sb3JzIDogMTYsXG5cdFx0XHRtaW5jb2xvcnJhdGlvIDogMCxcblx0XHRcdGNvbG9ycXVhbnRjeWNsZXMgOiAzLFxuXHRcdFx0XG5cdFx0XHQvLyBMYXllcmluZyBtZXRob2Rcblx0XHRcdGxheWVyaW5nIDogMCxcblx0XHRcdFxuXHRcdFx0Ly8gU1ZHIHJlbmRlcmluZ1xuXHRcdFx0c3Ryb2tld2lkdGggOiAxLFxuXHRcdFx0bGluZWZpbHRlciA6IGZhbHNlLFxuXHRcdFx0c2NhbGUgOiAxLFxuXHRcdFx0cm91bmRjb29yZHMgOiAxLFxuXHRcdFx0dmlld2JveCA6IGZhbHNlLFxuXHRcdFx0ZGVzYyA6IGZhbHNlLFxuXHRcdFx0bGNwciA6IDAsXG5cdFx0XHRxY3ByIDogMCxcblx0XHRcdFxuXHRcdFx0Ly8gQmx1clxuXHRcdFx0Ymx1cnJhZGl1cyA6IDAsXG5cdFx0XHRibHVyZGVsdGEgOiAyMFxuXHRcdFx0XG5cdFx0fSxcblx0XHQncG9zdGVyaXplZDEnOiB7IGNvbG9yc2FtcGxpbmc6MCwgbnVtYmVyb2Zjb2xvcnM6MiB9LFxuXHRcdCdwb3N0ZXJpemVkMic6IHsgbnVtYmVyb2Zjb2xvcnM6NCwgYmx1cnJhZGl1czo1IH0sXG5cdFx0J2N1cnZ5JzogeyBsdHJlczowLjAxLCBsaW5lZmlsdGVyOnRydWUsIHJpZ2h0YW5nbGVlbmhhbmNlOmZhbHNlIH0sXG5cdFx0J3NoYXJwJzogeyBxdHJlczowLjAxLCBsaW5lZmlsdGVyOmZhbHNlIH0sXG5cdFx0J2RldGFpbGVkJzogeyBwYXRob21pdDowLCByb3VuZGNvb3JkczoyLCBsdHJlczowLjUsIHF0cmVzOjAuNSwgbnVtYmVyb2Zjb2xvcnM6NjQgfSxcblx0XHQnc21vb3RoZWQnOiB7IGJsdXJyYWRpdXM6NSwgYmx1cmRlbHRhOiA2NCB9LFxuXHRcdCdncmF5c2NhbGUnOiB7IGNvbG9yc2FtcGxpbmc6MCwgY29sb3JxdWFudGN5Y2xlczoxLCBudW1iZXJvZmNvbG9yczo3IH0sXG5cdFx0J2ZpeGVkcGFsZXR0ZSc6IHsgY29sb3JzYW1wbGluZzowLCBjb2xvcnF1YW50Y3ljbGVzOjEsIG51bWJlcm9mY29sb3JzOjI3IH0sXG5cdFx0J3JhbmRvbXNhbXBsaW5nMSc6IHsgY29sb3JzYW1wbGluZzoxLCBudW1iZXJvZmNvbG9yczo4IH0sXG5cdFx0J3JhbmRvbXNhbXBsaW5nMic6IHsgY29sb3JzYW1wbGluZzoxLCBudW1iZXJvZmNvbG9yczo2NCB9LFxuXHRcdCdhcnRpc3RpYzEnOiB7IGNvbG9yc2FtcGxpbmc6MCwgY29sb3JxdWFudGN5Y2xlczoxLCBwYXRob21pdDowLCBibHVycmFkaXVzOjUsIGJsdXJkZWx0YTogNjQsIGx0cmVzOjAuMDEsIGxpbmVmaWx0ZXI6dHJ1ZSwgbnVtYmVyb2Zjb2xvcnM6MTYsIHN0cm9rZXdpZHRoOjIgfSxcblx0XHQnYXJ0aXN0aWMyJzogeyBxdHJlczowLjAxLCBjb2xvcnNhbXBsaW5nOjAsIGNvbG9ycXVhbnRjeWNsZXM6MSwgbnVtYmVyb2Zjb2xvcnM6NCwgc3Ryb2tld2lkdGg6MCB9LFxuXHRcdCdhcnRpc3RpYzMnOiB7IHF0cmVzOjEwLCBsdHJlczoxMCwgbnVtYmVyb2Zjb2xvcnM6OCB9LFxuXHRcdCdhcnRpc3RpYzQnOiB7IHF0cmVzOjEwLCBsdHJlczoxMCwgbnVtYmVyb2Zjb2xvcnM6NjQsIGJsdXJyYWRpdXM6NSwgYmx1cmRlbHRhOiAyNTYsIHN0cm9rZXdpZHRoOjIgfSxcblx0XHQncG9zdGVyaXplZDMnOiB7IGx0cmVzOiAxLCBxdHJlczogMSwgcGF0aG9taXQ6IDIwLCByaWdodGFuZ2xlZW5oYW5jZTogdHJ1ZSwgY29sb3JzYW1wbGluZzogMCwgbnVtYmVyb2Zjb2xvcnM6IDMsXG5cdFx0XHRtaW5jb2xvcnJhdGlvOiAwLCBjb2xvcnF1YW50Y3ljbGVzOiAzLCBibHVycmFkaXVzOiAzLCBibHVyZGVsdGE6IDIwLCBzdHJva2V3aWR0aDogMCwgbGluZWZpbHRlcjogZmFsc2UsXG5cdFx0XHRyb3VuZGNvb3JkczogMSwgcGFsOiBbIHsgcjogMCwgZzogMCwgYjogMTAwLCBhOiAyNTUgfSwgeyByOiAyNTUsIGc6IDI1NSwgYjogMjU1LCBhOiAyNTUgfSBdIH1cblx0fSwvLyBFbmQgb2Ygb3B0aW9ucHJlc2V0c1xuXHRcblx0Ly8gY3JlYXRpbmcgb3B0aW9ucyBvYmplY3QsIHNldHRpbmcgZGVmYXVsdHMgZm9yIG1pc3NpbmcgdmFsdWVzXG5cdHRoaXMuY2hlY2tvcHRpb25zID0gZnVuY3Rpb24ob3B0aW9ucyl7XG5cdFx0b3B0aW9ucyA9IG9wdGlvbnMgfHwge307XG5cdFx0Ly8gT3B0aW9uIHByZXNldFxuXHRcdGlmKHR5cGVvZiBvcHRpb25zID09PSAnc3RyaW5nJyl7XG5cdFx0XHRvcHRpb25zID0gb3B0aW9ucy50b0xvd2VyQ2FzZSgpO1xuXHRcdFx0aWYoIF90aGlzLm9wdGlvbnByZXNldHNbb3B0aW9uc10gKXsgb3B0aW9ucyA9IF90aGlzLm9wdGlvbnByZXNldHNbb3B0aW9uc107IH1lbHNleyBvcHRpb25zID0ge307IH1cblx0XHR9XG5cdFx0Ly8gRGVmYXVsdHNcblx0XHR2YXIgb2sgPSBPYmplY3Qua2V5cyhfdGhpcy5vcHRpb25wcmVzZXRzWydkZWZhdWx0J10pO1xuXHRcdGZvcih2YXIgaz0wOyBrPG9rLmxlbmd0aDsgaysrKXtcblx0XHRcdGlmKCFvcHRpb25zLmhhc093blByb3BlcnR5KG9rW2tdKSl7IG9wdGlvbnNbb2tba11dID0gX3RoaXMub3B0aW9ucHJlc2V0c1snZGVmYXVsdCddW29rW2tdXTsgfVxuXHRcdH1cblx0XHQvLyBvcHRpb25zLnBhbCBpcyBub3QgZGVmaW5lZCBoZXJlLCB0aGUgY3VzdG9tIHBhbGV0dGUgc2hvdWxkIGJlIGFkZGVkIGV4dGVybmFsbHk6IG9wdGlvbnMucGFsID0gWyB7ICdyJzowLCAnZyc6MCwgJ2InOjAsICdhJzoyNTUgfSwgey4uLn0sIC4uLiBdO1xuXHRcdC8vIG9wdGlvbnMubGF5ZXJjb250YWluZXJpZCBpcyBub3QgZGVmaW5lZCBoZXJlLCBjYW4gYmUgYWRkZWQgZXh0ZXJuYWxseTogb3B0aW9ucy5sYXllcmNvbnRhaW5lcmlkID0gJ215ZGl2JzsgLi4uIDxkaXYgaWQ9XCJteWRpdlwiPjwvZGl2PlxuXHRcdHJldHVybiBvcHRpb25zO1xuXHR9LC8vIEVuZCBvZiBjaGVja29wdGlvbnMoKVxuXHRcblx0Ly8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vXG5cdC8vXG5cdC8vICBWZWN0b3JpemluZyBmdW5jdGlvbnNcblx0Ly9cblx0Ly8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vXG5cdFxuXHQvLyAxLiBDb2xvciBxdWFudGl6YXRpb25cblx0Ly8gVXNpbmcgYSBmb3JtIG9mIGstbWVhbnMgY2x1c3RlcmluZyByZXBlYXRlYWQgb3B0aW9ucy5jb2xvcnF1YW50Y3ljbGVzIHRpbWVzLiBodHRwOi8vZW4ud2lraXBlZGlhLm9yZy93aWtpL0NvbG9yX3F1YW50aXphdGlvblxuXHR0aGlzLmNvbG9ycXVhbnRpemF0aW9uID0gZnVuY3Rpb24oIGltZ2QsIG9wdGlvbnMgKXtcblx0XHR2YXIgYXJyID0gW10sIGlkeD0wLCBjZCxjZGwsY2ksIHBhbGV0dGVhY2MgPSBbXSwgcGl4ZWxudW0gPSBpbWdkLndpZHRoICogaW1nZC5oZWlnaHQsIGksIGosIGssIGNudCwgcGFsZXR0ZTtcblx0XHRcblx0XHQvLyBpbWdkLmRhdGEgbXVzdCBiZSBSR0JBLCBub3QganVzdCBSR0Jcblx0XHRpZiggaW1nZC5kYXRhLmxlbmd0aCA8IHBpeGVsbnVtICogNCApe1xuXHRcdFx0dmFyIG5ld2ltZ2RkYXRhID0gbmV3IFVpbnQ4Q2xhbXBlZEFycmF5KHBpeGVsbnVtICogNCk7XG5cdFx0XHRmb3IodmFyIHB4Y250ID0gMDsgcHhjbnQgPCBwaXhlbG51bSA7IHB4Y250Kyspe1xuXHRcdFx0XHRuZXdpbWdkZGF0YVtweGNudCo0ICBdID0gaW1nZC5kYXRhW3B4Y250KjMgIF07XG5cdFx0XHRcdG5ld2ltZ2RkYXRhW3B4Y250KjQrMV0gPSBpbWdkLmRhdGFbcHhjbnQqMysxXTtcblx0XHRcdFx0bmV3aW1nZGRhdGFbcHhjbnQqNCsyXSA9IGltZ2QuZGF0YVtweGNudCozKzJdO1xuXHRcdFx0XHRuZXdpbWdkZGF0YVtweGNudCo0KzNdID0gMjU1O1xuXHRcdFx0fVxuXHRcdFx0aW1nZC5kYXRhID0gbmV3aW1nZGRhdGE7XG5cdFx0fS8vIEVuZCBvZiBSR0JBIGltZ2QuZGF0YSBjaGVja1xuXHRcdFxuXHRcdC8vIEZpbGxpbmcgYXJyIChjb2xvciBpbmRleCBhcnJheSkgd2l0aCAtMVxuXHRcdGZvciggaj0wOyBqPGltZ2QuaGVpZ2h0KzI7IGorKyApeyBhcnJbal09W107IGZvcihpPTA7IGk8aW1nZC53aWR0aCsyIDsgaSsrKXsgYXJyW2pdW2ldID0gLTE7IH0gfVxuXHRcdFxuXHRcdC8vIFVzZSBjdXN0b20gcGFsZXR0ZSBpZiBwYWwgaXMgZGVmaW5lZCBvciBzYW1wbGUgLyBnZW5lcmF0ZSBjdXN0b20gbGVuZ3RoIHBhbGV0dGVcblx0XHRpZihvcHRpb25zLnBhbCl7XG5cdFx0XHRwYWxldHRlID0gb3B0aW9ucy5wYWw7XG5cdFx0fWVsc2UgaWYob3B0aW9ucy5jb2xvcnNhbXBsaW5nID09PSAwKXtcblx0XHRcdHBhbGV0dGUgPSBfdGhpcy5nZW5lcmF0ZXBhbGV0dGUob3B0aW9ucy5udW1iZXJvZmNvbG9ycyk7XG5cdFx0fWVsc2UgaWYob3B0aW9ucy5jb2xvcnNhbXBsaW5nID09PSAxKXtcblx0XHRcdHBhbGV0dGUgPSBfdGhpcy5zYW1wbGVwYWxldHRlKCBvcHRpb25zLm51bWJlcm9mY29sb3JzLCBpbWdkICk7XG5cdFx0fWVsc2V7XG5cdFx0XHRwYWxldHRlID0gX3RoaXMuc2FtcGxlcGFsZXR0ZTIoIG9wdGlvbnMubnVtYmVyb2Zjb2xvcnMsIGltZ2QgKTtcblx0XHR9XG5cdFx0XG5cdFx0Ly8gU2VsZWN0aXZlIEdhdXNzaWFuIGJsdXIgcHJlcHJvY2Vzc2luZ1xuXHRcdGlmKCBvcHRpb25zLmJsdXJyYWRpdXMgPiAwICl7IGltZ2QgPSBfdGhpcy5ibHVyKCBpbWdkLCBvcHRpb25zLmJsdXJyYWRpdXMsIG9wdGlvbnMuYmx1cmRlbHRhICk7IH1cblx0XHRcblx0XHQvLyBSZXBlYXQgY2x1c3RlcmluZyBzdGVwIG9wdGlvbnMuY29sb3JxdWFudGN5Y2xlcyB0aW1lc1xuXHRcdGZvciggY250PTA7IGNudCA8IG9wdGlvbnMuY29sb3JxdWFudGN5Y2xlczsgY250KysgKXtcblx0XHRcdFxuXHRcdFx0Ly8gQXZlcmFnZSBjb2xvcnMgZnJvbSB0aGUgc2Vjb25kIGl0ZXJhdGlvblxuXHRcdFx0aWYoY250PjApe1xuXHRcdFx0XHQvLyBhdmVyYWdpbmcgcGFsZXR0ZWFjYyBmb3IgcGFsZXR0ZVxuXHRcdFx0XHRmb3IoIGs9MDsgayA8IHBhbGV0dGUubGVuZ3RoOyBrKysgKXtcblx0XHRcdFx0XHRcblx0XHRcdFx0XHQvLyBhdmVyYWdpbmdcblx0XHRcdFx0XHRpZiggcGFsZXR0ZWFjY1trXS5uID4gMCApe1xuXHRcdFx0XHRcdFx0cGFsZXR0ZVtrXSA9IHsgIHI6IE1hdGguZmxvb3IoIHBhbGV0dGVhY2Nba10uciAvIHBhbGV0dGVhY2Nba10ubiApLFxuXHRcdFx0XHRcdFx0XHRcdFx0XHRnOiBNYXRoLmZsb29yKCBwYWxldHRlYWNjW2tdLmcgLyBwYWxldHRlYWNjW2tdLm4gKSxcblx0XHRcdFx0XHRcdFx0XHRcdFx0YjogTWF0aC5mbG9vciggcGFsZXR0ZWFjY1trXS5iIC8gcGFsZXR0ZWFjY1trXS5uICksXG5cdFx0XHRcdFx0XHRcdFx0XHRcdGE6ICBNYXRoLmZsb29yKCBwYWxldHRlYWNjW2tdLmEgLyBwYWxldHRlYWNjW2tdLm4gKSB9O1xuXHRcdFx0XHRcdH1cblx0XHRcdFx0XHRcblx0XHRcdFx0XHQvLyBSYW5kb21pemluZyBhIGNvbG9yLCBpZiB0aGVyZSBhcmUgdG9vIGZldyBwaXhlbHMgYW5kIHRoZXJlIHdpbGwgYmUgYSBuZXcgY3ljbGVcblx0XHRcdFx0XHRpZiggKCBwYWxldHRlYWNjW2tdLm4vcGl4ZWxudW0gPCBvcHRpb25zLm1pbmNvbG9ycmF0aW8gKSAmJiAoIGNudCA8IG9wdGlvbnMuY29sb3JxdWFudGN5Y2xlcy0xICkgKXtcblx0XHRcdFx0XHRcdHBhbGV0dGVba10gPSB7ICByOiBNYXRoLmZsb29yKE1hdGgucmFuZG9tKCkqMjU1KSxcblx0XHRcdFx0XHRcdFx0XHRcdFx0ZzogTWF0aC5mbG9vcihNYXRoLnJhbmRvbSgpKjI1NSksXG5cdFx0XHRcdFx0XHRcdFx0XHRcdGI6IE1hdGguZmxvb3IoTWF0aC5yYW5kb20oKSoyNTUpLFxuXHRcdFx0XHRcdFx0XHRcdFx0XHRhOiBNYXRoLmZsb29yKE1hdGgucmFuZG9tKCkqMjU1KSB9O1xuXHRcdFx0XHRcdH1cblx0XHRcdFx0XHRcblx0XHRcdFx0fS8vIEVuZCBvZiBwYWxldHRlIGxvb3Bcblx0XHRcdH0vLyBFbmQgb2YgQXZlcmFnZSBjb2xvcnMgZnJvbSB0aGUgc2Vjb25kIGl0ZXJhdGlvblxuXHRcdFx0XG5cdFx0XHQvLyBSZXNldGluZyBwYWxldHRlIGFjY3VtdWxhdG9yIGZvciBhdmVyYWdpbmdcblx0XHRcdGZvciggaT0wOyBpIDwgcGFsZXR0ZS5sZW5ndGg7IGkrKyApeyBwYWxldHRlYWNjW2ldID0geyByOjAsIGc6MCwgYjowLCBhOjAsIG46MCB9OyB9XG5cdFx0XHRcblx0XHRcdC8vIGxvb3AgdGhyb3VnaCBhbGwgcGl4ZWxzXG5cdFx0XHRmb3IoIGo9MDsgaiA8IGltZ2QuaGVpZ2h0OyBqKysgKXtcblx0XHRcdFx0Zm9yKCBpPTA7IGkgPCBpbWdkLndpZHRoOyBpKysgKXtcblx0XHRcdFx0XHRcblx0XHRcdFx0XHQvLyBwaXhlbCBpbmRleFxuXHRcdFx0XHRcdGlkeCA9IChqKmltZ2Qud2lkdGgraSkqNDtcblx0XHRcdFx0XHRcblx0XHRcdFx0XHQvLyBmaW5kIGNsb3Nlc3QgY29sb3IgZnJvbSBwYWxldHRlIGJ5IG1lYXN1cmluZyAocmVjdGlsaW5lYXIpIGNvbG9yIGRpc3RhbmNlIGJldHdlZW4gdGhpcyBwaXhlbCBhbmQgYWxsIHBhbGV0dGUgY29sb3JzXG5cdFx0XHRcdFx0Y2k9MDsgY2RsID0gMTAyNDsgLy8gNCAqIDI1NiBpcyB0aGUgbWF4aW11bSBSR0JBIGRpc3RhbmNlXG5cdFx0XHRcdFx0Zm9yKCBrPTA7IGs8cGFsZXR0ZS5sZW5ndGg7IGsrKyApe1xuXHRcdFx0XHRcdFx0XG5cdFx0XHRcdFx0XHQvLyBJbiBteSBleHBlcmllbmNlLCBodHRwczovL2VuLndpa2lwZWRpYS5vcmcvd2lraS9SZWN0aWxpbmVhcl9kaXN0YW5jZSB3b3JrcyBiZXR0ZXIgdGhhbiBodHRwczovL2VuLndpa2lwZWRpYS5vcmcvd2lraS9FdWNsaWRlYW5fZGlzdGFuY2Vcblx0XHRcdFx0XHRcdGNkID0gTWF0aC5hYnMocGFsZXR0ZVtrXS5yLWltZ2QuZGF0YVtpZHhdKSArIE1hdGguYWJzKHBhbGV0dGVba10uZy1pbWdkLmRhdGFbaWR4KzFdKSArIE1hdGguYWJzKHBhbGV0dGVba10uYi1pbWdkLmRhdGFbaWR4KzJdKSArIE1hdGguYWJzKHBhbGV0dGVba10uYS1pbWdkLmRhdGFbaWR4KzNdKTtcblx0XHRcdFx0XHRcdFxuXHRcdFx0XHRcdFx0Ly8gUmVtZW1iZXIgdGhpcyBjb2xvciBpZiB0aGlzIGlzIHRoZSBjbG9zZXN0IHlldFxuXHRcdFx0XHRcdFx0aWYoY2Q8Y2RsKXsgY2RsID0gY2Q7IGNpID0gazsgfVxuXHRcdFx0XHRcdFx0XG5cdFx0XHRcdFx0fS8vIEVuZCBvZiBwYWxldHRlIGxvb3Bcblx0XHRcdFx0XHRcblx0XHRcdFx0XHQvLyBhZGQgdG8gcGFsZXR0YWNjXG5cdFx0XHRcdFx0cGFsZXR0ZWFjY1tjaV0uciArPSBpbWdkLmRhdGFbaWR4ICBdO1xuXHRcdFx0XHRcdHBhbGV0dGVhY2NbY2ldLmcgKz0gaW1nZC5kYXRhW2lkeCsxXTtcblx0XHRcdFx0XHRwYWxldHRlYWNjW2NpXS5iICs9IGltZ2QuZGF0YVtpZHgrMl07XG5cdFx0XHRcdFx0cGFsZXR0ZWFjY1tjaV0uYSArPSBpbWdkLmRhdGFbaWR4KzNdO1xuXHRcdFx0XHRcdHBhbGV0dGVhY2NbY2ldLm4rKztcblx0XHRcdFx0XHRcblx0XHRcdFx0XHQvLyB1cGRhdGUgdGhlIGluZGV4ZWQgY29sb3IgYXJyYXlcblx0XHRcdFx0XHRhcnJbaisxXVtpKzFdID0gY2k7XG5cdFx0XHRcdFx0XG5cdFx0XHRcdH0vLyBFbmQgb2YgaSBsb29wXG5cdFx0XHR9Ly8gRW5kIG9mIGogbG9vcFxuXHRcdFx0XG5cdFx0fS8vIEVuZCBvZiBSZXBlYXQgY2x1c3RlcmluZyBzdGVwIG9wdGlvbnMuY29sb3JxdWFudGN5Y2xlcyB0aW1lc1xuXHRcdFxuXHRcdHJldHVybiB7IGFycmF5OmFyciwgcGFsZXR0ZTpwYWxldHRlIH07XG5cdFx0XG5cdH0sLy8gRW5kIG9mIGNvbG9ycXVhbnRpemF0aW9uKClcblx0XG5cdC8vIFNhbXBsaW5nIGEgcGFsZXR0ZSBmcm9tIGltYWdlZGF0YVxuXHR0aGlzLnNhbXBsZXBhbGV0dGUgPSBmdW5jdGlvbiggbnVtYmVyb2Zjb2xvcnMsIGltZ2QgKXtcblx0XHR2YXIgaWR4LCBwYWxldHRlPVtdO1xuXHRcdGZvcih2YXIgaT0wOyBpPG51bWJlcm9mY29sb3JzOyBpKyspe1xuXHRcdFx0aWR4ID0gTWF0aC5mbG9vciggTWF0aC5yYW5kb20oKSAqIGltZ2QuZGF0YS5sZW5ndGggLyA0ICkgKiA0O1xuXHRcdFx0cGFsZXR0ZS5wdXNoKHsgcjppbWdkLmRhdGFbaWR4ICBdLCBnOmltZ2QuZGF0YVtpZHgrMV0sIGI6aW1nZC5kYXRhW2lkeCsyXSwgYTppbWdkLmRhdGFbaWR4KzNdIH0pO1xuXHRcdH1cblx0XHRyZXR1cm4gcGFsZXR0ZTtcblx0fSwvLyBFbmQgb2Ygc2FtcGxlcGFsZXR0ZSgpXG5cdFxuXHQvLyBEZXRlcm1pbmlzdGljIHNhbXBsaW5nIGEgcGFsZXR0ZSBmcm9tIGltYWdlZGF0YTogcmVjdGFuZ3VsYXIgZ3JpZFxuXHR0aGlzLnNhbXBsZXBhbGV0dGUyID0gZnVuY3Rpb24oIG51bWJlcm9mY29sb3JzLCBpbWdkICl7XG5cdFx0dmFyIGlkeCwgcGFsZXR0ZT1bXSwgbmkgPSBNYXRoLmNlaWwoTWF0aC5zcXJ0KG51bWJlcm9mY29sb3JzKSksIG5qID0gTWF0aC5jZWlsKG51bWJlcm9mY29sb3JzL25pKSxcblx0XHRcdHZ4ID0gaW1nZC53aWR0aCAvIChuaSsxKSwgdnkgPSBpbWdkLmhlaWdodCAvIChuaisxKTtcblx0XHRmb3IodmFyIGo9MDsgajxuajsgaisrKXtcblx0XHRcdGZvcih2YXIgaT0wOyBpPG5pOyBpKyspe1xuXHRcdFx0XHRpZihwYWxldHRlLmxlbmd0aCA9PT0gbnVtYmVyb2Zjb2xvcnMpe1xuXHRcdFx0XHRcdGJyZWFrO1xuXHRcdFx0XHR9ZWxzZXtcblx0XHRcdFx0XHRpZHggPSBNYXRoLmZsb29yKCAoKGorMSkqdnkpICogaW1nZC53aWR0aCArICgoaSsxKSp2eCkgKSAqIDQ7XG5cdFx0XHRcdFx0cGFsZXR0ZS5wdXNoKCB7IHI6aW1nZC5kYXRhW2lkeF0sIGc6aW1nZC5kYXRhW2lkeCsxXSwgYjppbWdkLmRhdGFbaWR4KzJdLCBhOmltZ2QuZGF0YVtpZHgrM10gfSApO1xuXHRcdFx0XHR9XG5cdFx0XHR9XG5cdFx0fVxuXHRcdHJldHVybiBwYWxldHRlO1xuXHR9LC8vIEVuZCBvZiBzYW1wbGVwYWxldHRlMigpXG5cdFxuXHQvLyBHZW5lcmF0aW5nIGEgcGFsZXR0ZSB3aXRoIG51bWJlcm9mY29sb3JzXG5cdHRoaXMuZ2VuZXJhdGVwYWxldHRlID0gZnVuY3Rpb24obnVtYmVyb2Zjb2xvcnMpe1xuXHRcdHZhciBwYWxldHRlID0gW10sIHJjbnQsIGdjbnQsIGJjbnQ7XG5cdFx0aWYobnVtYmVyb2Zjb2xvcnM8OCl7XG5cdFx0XHRcblx0XHRcdC8vIEdyYXlzY2FsZVxuXHRcdFx0dmFyIGdyYXlzdGVwID0gTWF0aC5mbG9vcigyNTUvKG51bWJlcm9mY29sb3JzLTEpKTtcblx0XHRcdGZvcih2YXIgaT0wOyBpPG51bWJlcm9mY29sb3JzOyBpKyspeyBwYWxldHRlLnB1c2goeyByOmkqZ3JheXN0ZXAsIGc6aSpncmF5c3RlcCwgYjppKmdyYXlzdGVwLCBhOjI1NSB9KTsgfVxuXHRcdFx0XG5cdFx0fWVsc2V7XG5cdFx0XHRcblx0XHRcdC8vIFJHQiBjb2xvciBjdWJlXG5cdFx0XHR2YXIgY29sb3JxbnVtID0gTWF0aC5mbG9vcihNYXRoLnBvdyhudW1iZXJvZmNvbG9ycywgMS8zKSksIC8vIE51bWJlciBvZiBwb2ludHMgb24gZWFjaCBlZGdlIG9uIHRoZSBSR0IgY29sb3IgY3ViZVxuXHRcdFx0XHRjb2xvcnN0ZXAgPSBNYXRoLmZsb29yKDI1NS8oY29sb3JxbnVtLTEpKSwgLy8gZGlzdGFuY2UgYmV0d2VlbiBwb2ludHNcblx0XHRcdFx0cm5kbnVtID0gbnVtYmVyb2Zjb2xvcnMgLSBjb2xvcnFudW0qY29sb3JxbnVtKmNvbG9ycW51bTsgLy8gbnVtYmVyIG9mIHJhbmRvbSBjb2xvcnNcblx0XHRcdFxuXHRcdFx0Zm9yKHJjbnQ9MDsgcmNudDxjb2xvcnFudW07IHJjbnQrKyl7XG5cdFx0XHRcdGZvcihnY250PTA7IGdjbnQ8Y29sb3JxbnVtOyBnY250Kyspe1xuXHRcdFx0XHRcdGZvcihiY250PTA7IGJjbnQ8Y29sb3JxbnVtOyBiY250Kyspe1xuXHRcdFx0XHRcdFx0cGFsZXR0ZS5wdXNoKCB7IHI6cmNudCpjb2xvcnN0ZXAsIGc6Z2NudCpjb2xvcnN0ZXAsIGI6YmNudCpjb2xvcnN0ZXAsIGE6MjU1IH0gKTtcblx0XHRcdFx0XHR9Ly8gRW5kIG9mIGJsdWUgbG9vcFxuXHRcdFx0XHR9Ly8gRW5kIG9mIGdyZWVuIGxvb3Bcblx0XHRcdH0vLyBFbmQgb2YgcmVkIGxvb3Bcblx0XHRcdFxuXHRcdFx0Ly8gUmVzdCBpcyByYW5kb21cblx0XHRcdGZvcihyY250PTA7IHJjbnQ8cm5kbnVtOyByY250KyspeyBwYWxldHRlLnB1c2goeyByOk1hdGguZmxvb3IoTWF0aC5yYW5kb20oKSoyNTUpLCBnOk1hdGguZmxvb3IoTWF0aC5yYW5kb20oKSoyNTUpLCBiOk1hdGguZmxvb3IoTWF0aC5yYW5kb20oKSoyNTUpLCBhOk1hdGguZmxvb3IoTWF0aC5yYW5kb20oKSoyNTUpIH0pOyB9XG5cblx0XHR9Ly8gRW5kIG9mIG51bWJlcm9mY29sb3JzIGNoZWNrXG5cdFx0XG5cdFx0cmV0dXJuIHBhbGV0dGU7XG5cdH0sLy8gRW5kIG9mIGdlbmVyYXRlcGFsZXR0ZSgpXG5cdFx0XG5cdC8vIDIuIExheWVyIHNlcGFyYXRpb24gYW5kIGVkZ2UgZGV0ZWN0aW9uXG5cdC8vIEVkZ2Ugbm9kZSB0eXBlcyAoIFx1MjU5MzogdGhpcyBsYXllciBvciAxOyBcdTI1OTE6IG5vdCB0aGlzIGxheWVyIG9yIDAgKVxuXHQvLyAxMiAgXHUyNTkxXHUyNTkxICBcdTI1OTNcdTI1OTEgIFx1MjU5MVx1MjU5MyAgXHUyNTkzXHUyNTkzICBcdTI1OTFcdTI1OTEgIFx1MjU5M1x1MjU5MSAgXHUyNTkxXHUyNTkzICBcdTI1OTNcdTI1OTMgIFx1MjU5MVx1MjU5MSAgXHUyNTkzXHUyNTkxICBcdTI1OTFcdTI1OTMgIFx1MjU5M1x1MjU5MyAgXHUyNTkxXHUyNTkxICBcdTI1OTNcdTI1OTEgIFx1MjU5MVx1MjU5MyAgXHUyNTkzXHUyNTkzXG5cdC8vIDQ4ICBcdTI1OTFcdTI1OTEgIFx1MjU5MVx1MjU5MSAgXHUyNTkxXHUyNTkxICBcdTI1OTFcdTI1OTEgIFx1MjU5MVx1MjU5MyAgXHUyNTkxXHUyNTkzICBcdTI1OTFcdTI1OTMgIFx1MjU5MVx1MjU5MyAgXHUyNTkzXHUyNTkxICBcdTI1OTNcdTI1OTEgIFx1MjU5M1x1MjU5MSAgXHUyNTkzXHUyNTkxICBcdTI1OTNcdTI1OTMgIFx1MjU5M1x1MjU5MyAgXHUyNTkzXHUyNTkzICBcdTI1OTNcdTI1OTNcblx0Ly8gICAgIDAgICAxICAgMiAgIDMgICA0ICAgNSAgIDYgICA3ICAgOCAgIDkgICAxMCAgMTEgIDEyICAxMyAgMTQgIDE1XG5cdHRoaXMubGF5ZXJpbmcgPSBmdW5jdGlvbihpaSl7XG5cdFx0Ly8gQ3JlYXRpbmcgbGF5ZXJzIGZvciBlYWNoIGluZGV4ZWQgY29sb3IgaW4gYXJyXG5cdFx0dmFyIGxheWVycyA9IFtdLCB2YWw9MCwgYWggPSBpaS5hcnJheS5sZW5ndGgsIGF3ID0gaWkuYXJyYXlbMF0ubGVuZ3RoLCBuMSxuMixuMyxuNCxuNSxuNixuNyxuOCwgaSwgaiwgaztcblx0XHRcblx0XHQvLyBDcmVhdGUgbGF5ZXJzXG5cdFx0Zm9yKGs9MDsgazxpaS5wYWxldHRlLmxlbmd0aDsgaysrKXtcblx0XHRcdGxheWVyc1trXSA9IFtdO1xuXHRcdFx0Zm9yKGo9MDsgajxhaDsgaisrKXtcblx0XHRcdFx0bGF5ZXJzW2tdW2pdID0gW107XG5cdFx0XHRcdGZvcihpPTA7IGk8YXc7IGkrKyl7XG5cdFx0XHRcdFx0bGF5ZXJzW2tdW2pdW2ldPTA7XG5cdFx0XHRcdH1cblx0XHRcdH1cblx0XHR9XG5cdFx0XG5cdFx0Ly8gTG9vcGluZyB0aHJvdWdoIGFsbCBwaXhlbHMgYW5kIGNhbGN1bGF0aW5nIGVkZ2Ugbm9kZSB0eXBlXG5cdFx0Zm9yKGo9MTsgajxhaC0xOyBqKyspe1xuXHRcdFx0Zm9yKGk9MTsgaTxhdy0xOyBpKyspe1xuXHRcdFx0XHRcblx0XHRcdFx0Ly8gVGhpcyBwaXhlbCdzIGluZGV4ZWQgY29sb3Jcblx0XHRcdFx0dmFsID0gaWkuYXJyYXlbal1baV07XG5cdFx0XHRcdFxuXHRcdFx0XHQvLyBBcmUgbmVpZ2hib3IgcGl4ZWwgY29sb3JzIHRoZSBzYW1lP1xuXHRcdFx0XHRuMSA9IGlpLmFycmF5W2otMV1baS0xXT09PXZhbCA/IDEgOiAwO1xuXHRcdFx0XHRuMiA9IGlpLmFycmF5W2otMV1baSAgXT09PXZhbCA/IDEgOiAwO1xuXHRcdFx0XHRuMyA9IGlpLmFycmF5W2otMV1baSsxXT09PXZhbCA/IDEgOiAwO1xuXHRcdFx0XHRuNCA9IGlpLmFycmF5W2ogIF1baS0xXT09PXZhbCA/IDEgOiAwO1xuXHRcdFx0XHRuNSA9IGlpLmFycmF5W2ogIF1baSsxXT09PXZhbCA/IDEgOiAwO1xuXHRcdFx0XHRuNiA9IGlpLmFycmF5W2orMV1baS0xXT09PXZhbCA/IDEgOiAwO1xuXHRcdFx0XHRuNyA9IGlpLmFycmF5W2orMV1baSAgXT09PXZhbCA/IDEgOiAwO1xuXHRcdFx0XHRuOCA9IGlpLmFycmF5W2orMV1baSsxXT09PXZhbCA/IDEgOiAwO1xuXHRcdFx0XHRcblx0XHRcdFx0Ly8gdGhpcyBwaXhlbCdzIHR5cGUgYW5kIGxvb2tpbmcgYmFjayBvbiBwcmV2aW91cyBwaXhlbHNcblx0XHRcdFx0bGF5ZXJzW3ZhbF1baisxXVtpKzFdID0gMSArIG41ICogMiArIG44ICogNCArIG43ICogOCA7XG5cdFx0XHRcdGlmKCFuNCl7IGxheWVyc1t2YWxdW2orMV1baSAgXSA9IDAgKyAyICsgbjcgKiA0ICsgbjYgKiA4IDsgfVxuXHRcdFx0XHRpZighbjIpeyBsYXllcnNbdmFsXVtqICBdW2krMV0gPSAwICsgbjMqMiArIG41ICogNCArIDggOyB9XG5cdFx0XHRcdGlmKCFuMSl7IGxheWVyc1t2YWxdW2ogIF1baSAgXSA9IDAgKyBuMioyICsgNCArIG40ICogOCA7IH1cblx0XHRcdFx0XG5cdFx0XHR9Ly8gRW5kIG9mIGkgbG9vcFxuXHRcdH0vLyBFbmQgb2YgaiBsb29wXG5cdFx0XG5cdFx0cmV0dXJuIGxheWVycztcblx0fSwvLyBFbmQgb2YgbGF5ZXJpbmcoKVxuXHRcblx0Ly8gMi4gTGF5ZXIgc2VwYXJhdGlvbiBhbmQgZWRnZSBkZXRlY3Rpb25cblx0Ly8gRWRnZSBub2RlIHR5cGVzICggXHUyNTkzOiB0aGlzIGxheWVyIG9yIDE7IFx1MjU5MTogbm90IHRoaXMgbGF5ZXIgb3IgMCApXG5cdC8vIDEyICBcdTI1OTFcdTI1OTEgIFx1MjU5M1x1MjU5MSAgXHUyNTkxXHUyNTkzICBcdTI1OTNcdTI1OTMgIFx1MjU5MVx1MjU5MSAgXHUyNTkzXHUyNTkxICBcdTI1OTFcdTI1OTMgIFx1MjU5M1x1MjU5MyAgXHUyNTkxXHUyNTkxICBcdTI1OTNcdTI1OTEgIFx1MjU5MVx1MjU5MyAgXHUyNTkzXHUyNTkzICBcdTI1OTFcdTI1OTEgIFx1MjU5M1x1MjU5MSAgXHUyNTkxXHUyNTkzICBcdTI1OTNcdTI1OTNcblx0Ly8gNDggIFx1MjU5MVx1MjU5MSAgXHUyNTkxXHUyNTkxICBcdTI1OTFcdTI1OTEgIFx1MjU5MVx1MjU5MSAgXHUyNTkxXHUyNTkzICBcdTI1OTFcdTI1OTMgIFx1MjU5MVx1MjU5MyAgXHUyNTkxXHUyNTkzICBcdTI1OTNcdTI1OTEgIFx1MjU5M1x1MjU5MSAgXHUyNTkzXHUyNTkxICBcdTI1OTNcdTI1OTEgIFx1MjU5M1x1MjU5MyAgXHUyNTkzXHUyNTkzICBcdTI1OTNcdTI1OTMgIFx1MjU5M1x1MjU5M1xuXHQvLyAgICAgMCAgIDEgICAyICAgMyAgIDQgICA1ICAgNiAgIDcgICA4ICAgOSAgIDEwICAxMSAgMTIgIDEzICAxNCAgMTVcblx0dGhpcy5sYXllcmluZ3N0ZXAgPSBmdW5jdGlvbihpaSxjbnVtKXtcblx0XHQvLyBDcmVhdGluZyBsYXllcnMgZm9yIGVhY2ggaW5kZXhlZCBjb2xvciBpbiBhcnJcblx0XHR2YXIgbGF5ZXIgPSBbXSwgdmFsPTAsIGFoID0gaWkuYXJyYXkubGVuZ3RoLCBhdyA9IGlpLmFycmF5WzBdLmxlbmd0aCwgbjEsbjIsbjMsbjQsbjUsbjYsbjcsbjgsIGksIGosIGs7XG5cdFx0XG5cdFx0Ly8gQ3JlYXRlIGxheWVyXG5cdFx0Zm9yKGo9MDsgajxhaDsgaisrKXtcblx0XHRcdGxheWVyW2pdID0gW107XG5cdFx0XHRmb3IoaT0wOyBpPGF3OyBpKyspe1xuXHRcdFx0XHRsYXllcltqXVtpXT0wO1xuXHRcdFx0fVxuXHRcdH1cblx0XHRcblx0XHQvLyBMb29waW5nIHRocm91Z2ggYWxsIHBpeGVscyBhbmQgY2FsY3VsYXRpbmcgZWRnZSBub2RlIHR5cGVcblx0XHRmb3Ioaj0xOyBqPGFoOyBqKyspe1xuXHRcdFx0Zm9yKGk9MTsgaTxhdzsgaSsrKXtcblx0XHRcdFx0bGF5ZXJbal1baV0gPVxuXHRcdFx0XHRcdCggaWkuYXJyYXlbai0xXVtpLTFdPT09Y251bSA/IDEgOiAwICkgK1xuXHRcdFx0XHRcdCggaWkuYXJyYXlbai0xXVtpXT09PWNudW0gPyAyIDogMCApICtcblx0XHRcdFx0XHQoIGlpLmFycmF5W2pdW2ktMV09PT1jbnVtID8gOCA6IDAgKSArXG5cdFx0XHRcdFx0KCBpaS5hcnJheVtqXVtpXT09PWNudW0gPyA0IDogMCApXG5cdFx0XHRcdDtcblx0XHRcdH0vLyBFbmQgb2YgaSBsb29wXG5cdFx0fS8vIEVuZCBvZiBqIGxvb3Bcblx0XHRcdFxuXHRcdHJldHVybiBsYXllcjtcblx0fSwvLyBFbmQgb2YgbGF5ZXJpbmdzdGVwKClcblx0XG5cdC8vIFBvaW50IGluIHBvbHlnb24gdGVzdFxuXHR0aGlzLnBvaW50aW5wb2x5ID0gZnVuY3Rpb24oIHAsIHBhICl7XG5cdFx0dmFyIGlzaW49ZmFsc2U7XG5cblx0XHRmb3IodmFyIGk9MCxqPXBhLmxlbmd0aC0xOyBpPHBhLmxlbmd0aDsgaj1pKyspe1xuXHRcdFx0aXNpbiA9XG5cdFx0XHRcdCggKChwYVtpXS55ID4gcC55KSAhPT0gKHBhW2pdLnkgPiBwLnkpKSAmJiAocC54IDwgKHBhW2pdLnggLSBwYVtpXS54KSAqIChwLnkgLSBwYVtpXS55KSAvIChwYVtqXS55IC0gcGFbaV0ueSkgKyBwYVtpXS54KSApXG5cdFx0XHRcdD8gIWlzaW4gOiBpc2luO1xuXHRcdH1cblxuXHRcdHJldHVybiBpc2luO1xuXHR9LFxuXHRcblx0Ly8gTG9va3VwIHRhYmxlcyBmb3IgcGF0aHNjYW5cblx0Ly8gcGF0aHNjYW5fY29tYmluZWRfbG9va3VwWyBhcnJbcHldW3B4XSBdWyBkaXIgXSA9IFtuZXh0YXJycHlweCwgbmV4dGRpciwgZGVsdGFweCwgZGVsdGFweV07XG5cdHRoaXMucGF0aHNjYW5fY29tYmluZWRfbG9va3VwID0gW1xuXHRcdFtbLTEsLTEsLTEsLTFdLCBbLTEsLTEsLTEsLTFdLCBbLTEsLTEsLTEsLTFdLCBbLTEsLTEsLTEsLTFdXSwvLyBhcnJbcHldW3B4XT09PTAgaXMgaW52YWxpZFxuXHRcdFtbIDAsIDEsIDAsLTFdLCBbLTEsLTEsLTEsLTFdLCBbLTEsLTEsLTEsLTFdLCBbIDAsIDIsLTEsIDBdXSxcblx0XHRbWy0xLC0xLC0xLC0xXSwgWy0xLC0xLC0xLC0xXSwgWyAwLCAxLCAwLC0xXSwgWyAwLCAwLCAxLCAwXV0sXG5cdFx0W1sgMCwgMCwgMSwgMF0sIFstMSwtMSwtMSwtMV0sIFsgMCwgMiwtMSwgMF0sIFstMSwtMSwtMSwtMV1dLFxuXHRcdFxuXHRcdFtbLTEsLTEsLTEsLTFdLCBbIDAsIDAsIDEsIDBdLCBbIDAsIDMsIDAsIDFdLCBbLTEsLTEsLTEsLTFdXSxcblx0XHRbWzEzLCAzLCAwLCAxXSwgWzEzLCAyLC0xLCAwXSwgWyA3LCAxLCAwLC0xXSwgWyA3LCAwLCAxLCAwXV0sXG5cdFx0W1stMSwtMSwtMSwtMV0sIFsgMCwgMSwgMCwtMV0sIFstMSwtMSwtMSwtMV0sIFsgMCwgMywgMCwgMV1dLFxuXHRcdFtbIDAsIDMsIDAsIDFdLCBbIDAsIDIsLTEsIDBdLCBbLTEsLTEsLTEsLTFdLCBbLTEsLTEsLTEsLTFdXSxcblx0XHRcblx0XHRbWyAwLCAzLCAwLCAxXSwgWyAwLCAyLC0xLCAwXSwgWy0xLC0xLC0xLC0xXSwgWy0xLC0xLC0xLC0xXV0sXG5cdFx0W1stMSwtMSwtMSwtMV0sIFsgMCwgMSwgMCwtMV0sIFstMSwtMSwtMSwtMV0sIFsgMCwgMywgMCwgMV1dLFxuXHRcdFtbMTEsIDEsIDAsLTFdLCBbMTQsIDAsIDEsIDBdLCBbMTQsIDMsIDAsIDFdLCBbMTEsIDIsLTEsIDBdXSxcblx0XHRbWy0xLC0xLC0xLC0xXSwgWyAwLCAwLCAxLCAwXSwgWyAwLCAzLCAwLCAxXSwgWy0xLC0xLC0xLC0xXV0sXG5cdFx0XG5cdFx0W1sgMCwgMCwgMSwgMF0sIFstMSwtMSwtMSwtMV0sIFsgMCwgMiwtMSwgMF0sIFstMSwtMSwtMSwtMV1dLFxuXHRcdFtbLTEsLTEsLTEsLTFdLCBbLTEsLTEsLTEsLTFdLCBbIDAsIDEsIDAsLTFdLCBbIDAsIDAsIDEsIDBdXSxcblx0XHRbWyAwLCAxLCAwLC0xXSwgWy0xLC0xLC0xLC0xXSwgWy0xLC0xLC0xLC0xXSwgWyAwLCAyLC0xLCAwXV0sXG5cdFx0W1stMSwtMSwtMSwtMV0sIFstMSwtMSwtMSwtMV0sIFstMSwtMSwtMSwtMV0sIFstMSwtMSwtMSwtMV1dLy8gYXJyW3B5XVtweF09PT0xNSBpcyBpbnZhbGlkXG5cdF0sXG5cblx0Ly8gMy4gV2Fsa2luZyB0aHJvdWdoIGFuIGVkZ2Ugbm9kZSBhcnJheSwgZGlzY2FyZGluZyBlZGdlIG5vZGUgdHlwZXMgMCBhbmQgMTUgYW5kIGNyZWF0aW5nIHBhdGhzIGZyb20gdGhlIHJlc3QuXG5cdC8vIFdhbGsgZGlyZWN0aW9ucyAoZGlyKTogMCA+IDsgMSBeIDsgMiA8IDsgMyB2IFxuXHR0aGlzLnBhdGhzY2FuID0gZnVuY3Rpb24oIGFyciwgcGF0aG9taXQgKXtcblx0XHR2YXIgcGF0aHM9W10sIHBhY250PTAsIHBjbnQ9MCwgcHg9MCwgcHk9MCwgdyA9IGFyclswXS5sZW5ndGgsIGggPSBhcnIubGVuZ3RoLFxuXHRcdFx0ZGlyPTAsIHBhdGhmaW5pc2hlZD10cnVlLCBob2xlcGF0aD1mYWxzZSwgbG9va3Vwcm93O1xuXHRcdFxuXHRcdGZvcih2YXIgaj0wOyBqPGg7IGorKyl7XG5cdFx0XHRmb3IodmFyIGk9MDsgaTx3OyBpKyspe1xuXHRcdFx0XHRpZiggKGFycltqXVtpXSA9PSA0KSB8fCAoIGFycltqXVtpXSA9PSAxMSkgKXsgLy8gT3RoZXIgdmFsdWVzIGFyZSBub3QgdmFsaWRcblx0XHRcdFx0XHRcblx0XHRcdFx0XHQvLyBJbml0XG5cdFx0XHRcdFx0cHggPSBpOyBweSA9IGo7XG5cdFx0XHRcdFx0cGF0aHNbcGFjbnRdID0ge307XG5cdFx0XHRcdFx0cGF0aHNbcGFjbnRdLnBvaW50cyA9IFtdO1xuXHRcdFx0XHRcdHBhdGhzW3BhY250XS5ib3VuZGluZ2JveCA9IFtweCxweSxweCxweV07XG5cdFx0XHRcdFx0cGF0aHNbcGFjbnRdLmhvbGVjaGlsZHJlbiA9IFtdO1xuXHRcdFx0XHRcdHBhdGhmaW5pc2hlZCA9IGZhbHNlO1xuXHRcdFx0XHRcdHBjbnQ9MDtcblx0XHRcdFx0XHRob2xlcGF0aCA9IChhcnJbal1baV09PTExKTtcblx0XHRcdFx0XHRkaXIgPSAxO1xuXG5cdFx0XHRcdFx0Ly8gUGF0aCBwb2ludHMgbG9vcFxuXHRcdFx0XHRcdHdoaWxlKCFwYXRoZmluaXNoZWQpe1xuXHRcdFx0XHRcdFx0XG5cdFx0XHRcdFx0XHQvLyBOZXcgcGF0aCBwb2ludFxuXHRcdFx0XHRcdFx0cGF0aHNbcGFjbnRdLnBvaW50c1twY250XSA9IHt9O1xuXHRcdFx0XHRcdFx0cGF0aHNbcGFjbnRdLnBvaW50c1twY250XS54ID0gcHgtMTtcblx0XHRcdFx0XHRcdHBhdGhzW3BhY250XS5wb2ludHNbcGNudF0ueSA9IHB5LTE7XG5cdFx0XHRcdFx0XHRwYXRoc1twYWNudF0ucG9pbnRzW3BjbnRdLnQgPSBhcnJbcHldW3B4XTtcblx0XHRcdFx0XHRcdFxuXHRcdFx0XHRcdFx0Ly8gQm91bmRpbmcgYm94XG5cdFx0XHRcdFx0XHRpZiggKHB4LTEpIDwgcGF0aHNbcGFjbnRdLmJvdW5kaW5nYm94WzBdICl7IHBhdGhzW3BhY250XS5ib3VuZGluZ2JveFswXSA9IHB4LTE7IH1cblx0XHRcdFx0XHRcdGlmKCAocHgtMSkgPiBwYXRoc1twYWNudF0uYm91bmRpbmdib3hbMl0gKXsgcGF0aHNbcGFjbnRdLmJvdW5kaW5nYm94WzJdID0gcHgtMTsgfVxuXHRcdFx0XHRcdFx0aWYoIChweS0xKSA8IHBhdGhzW3BhY250XS5ib3VuZGluZ2JveFsxXSApeyBwYXRoc1twYWNudF0uYm91bmRpbmdib3hbMV0gPSBweS0xOyB9XG5cdFx0XHRcdFx0XHRpZiggKHB5LTEpID4gcGF0aHNbcGFjbnRdLmJvdW5kaW5nYm94WzNdICl7IHBhdGhzW3BhY250XS5ib3VuZGluZ2JveFszXSA9IHB5LTE7IH1cblx0XHRcdFx0XHRcdFxuXHRcdFx0XHRcdFx0Ly8gTmV4dDogbG9vayB1cCB0aGUgcmVwbGFjZW1lbnQsIGRpcmVjdGlvbiBhbmQgY29vcmRpbmF0ZSBjaGFuZ2VzID0gY2xlYXIgdGhpcyBjZWxsLCB0dXJuIGlmIHJlcXVpcmVkLCB3YWxrIGZvcndhcmRcblx0XHRcdFx0XHRcdGxvb2t1cHJvdyA9IF90aGlzLnBhdGhzY2FuX2NvbWJpbmVkX2xvb2t1cFsgYXJyW3B5XVtweF0gXVsgZGlyIF07XG5cdFx0XHRcdFx0XHRhcnJbcHldW3B4XSA9IGxvb2t1cHJvd1swXTsgZGlyID0gbG9va3Vwcm93WzFdOyBweCArPSBsb29rdXByb3dbMl07IHB5ICs9IGxvb2t1cHJvd1szXTtcblxuXHRcdFx0XHRcdFx0Ly8gQ2xvc2UgcGF0aFxuXHRcdFx0XHRcdFx0aWYoIChweC0xID09PSBwYXRoc1twYWNudF0ucG9pbnRzWzBdLnggKSAmJiAoIHB5LTEgPT09IHBhdGhzW3BhY250XS5wb2ludHNbMF0ueSApICl7XG5cdFx0XHRcdFx0XHRcdHBhdGhmaW5pc2hlZCA9IHRydWU7XG5cdFx0XHRcdFx0XHRcdFxuXHRcdFx0XHRcdFx0XHQvLyBEaXNjYXJkaW5nIHBhdGhzIHNob3J0ZXIgdGhhbiBwYXRob21pdFxuXHRcdFx0XHRcdFx0XHRpZiggcGF0aHNbcGFjbnRdLnBvaW50cy5sZW5ndGggPCBwYXRob21pdCApe1xuXHRcdFx0XHRcdFx0XHRcdHBhdGhzLnBvcCgpO1xuXHRcdFx0XHRcdFx0XHR9ZWxzZXtcblx0XHRcdFx0XHRcdFx0XG5cdFx0XHRcdFx0XHRcdFx0cGF0aHNbcGFjbnRdLmlzaG9sZXBhdGggPSBob2xlcGF0aCA/IHRydWUgOiBmYWxzZTtcblx0XHRcdFx0XHRcdFx0XHRcblx0XHRcdFx0XHRcdFx0XHQvLyBGaW5kaW5nIHRoZSBwYXJlbnQgc2hhcGUgZm9yIHRoaXMgaG9sZVxuXHRcdFx0XHRcdFx0XHRcdGlmKGhvbGVwYXRoKXtcblx0XHRcdFx0XHRcdFx0XHRcdFxuXHRcdFx0XHRcdFx0XHRcdFx0dmFyIHBhcmVudGlkeCA9IDAsIHBhcmVudGJib3ggPSBbLTEsLTEsdysxLGgrMV07XG5cdFx0XHRcdFx0XHRcdFx0XHRmb3IodmFyIHBhcmVudGNudD0wOyBwYXJlbnRjbnQgPCBwYWNudDsgcGFyZW50Y250Kyspe1xuXHRcdFx0XHRcdFx0XHRcdFx0XHRpZiggKCFwYXRoc1twYXJlbnRjbnRdLmlzaG9sZXBhdGgpICYmXG5cdFx0XHRcdFx0XHRcdFx0XHRcdFx0X3RoaXMuYm91bmRpbmdib3hpbmNsdWRlcyggcGF0aHNbcGFyZW50Y250XS5ib3VuZGluZ2JveCAsIHBhdGhzW3BhY250XS5ib3VuZGluZ2JveCApICYmXG5cdFx0XHRcdFx0XHRcdFx0XHRcdFx0X3RoaXMuYm91bmRpbmdib3hpbmNsdWRlcyggcGFyZW50YmJveCAsIHBhdGhzW3BhcmVudGNudF0uYm91bmRpbmdib3ggKSAmJlxuXHRcdFx0XHRcdFx0XHRcdFx0XHRcdF90aGlzLnBvaW50aW5wb2x5KCBwYXRoc1twYWNudF0ucG9pbnRzWzBdLCBwYXRoc1twYXJlbnRjbnRdLnBvaW50cyApXG5cdFx0XHRcdFx0XHRcdFx0XHRcdCl7XG5cdFx0XHRcdFx0XHRcdFx0XHRcdFx0cGFyZW50aWR4ID0gcGFyZW50Y250O1xuXHRcdFx0XHRcdFx0XHRcdFx0XHRcdHBhcmVudGJib3ggPSBwYXRoc1twYXJlbnRjbnRdLmJvdW5kaW5nYm94O1xuXHRcdFx0XHRcdFx0XHRcdFx0XHR9XG5cdFx0XHRcdFx0XHRcdFx0XHR9XG5cdFx0XHRcdFx0XHRcdFx0XHRcblx0XHRcdFx0XHRcdFx0XHRcdHBhdGhzW3BhcmVudGlkeF0uaG9sZWNoaWxkcmVuLnB1c2goIHBhY250ICk7XG5cdFx0XHRcdFx0XHRcdFx0XHRcblx0XHRcdFx0XHRcdFx0XHR9Ly8gRW5kIG9mIGhvbGVwYXRoIHBhcmVudCBmaW5kaW5nXG5cdFx0XHRcdFx0XHRcdFx0XG5cdFx0XHRcdFx0XHRcdFx0cGFjbnQrKztcblx0XHRcdFx0XHRcdFx0XG5cdFx0XHRcdFx0XHRcdH1cblx0XHRcdFx0XHRcdFx0XG5cdFx0XHRcdFx0XHR9Ly8gRW5kIG9mIENsb3NlIHBhdGhcblx0XHRcdFx0XHRcdFxuXHRcdFx0XHRcdFx0cGNudCsrO1xuXHRcdFx0XHRcdFx0XG5cdFx0XHRcdFx0fS8vIEVuZCBvZiBQYXRoIHBvaW50cyBsb29wXG5cdFx0XHRcdFx0XG5cdFx0XHRcdH0vLyBFbmQgb2YgRm9sbG93IHBhdGhcblx0XHRcdFx0XG5cdFx0XHR9Ly8gRW5kIG9mIGkgbG9vcFxuXHRcdH0vLyBFbmQgb2YgaiBsb29wXG5cdFx0XG5cdFx0cmV0dXJuIHBhdGhzO1xuXHR9LC8vIEVuZCBvZiBwYXRoc2NhbigpXG5cdFxuXHR0aGlzLmJvdW5kaW5nYm94aW5jbHVkZXMgPSBmdW5jdGlvbiggcGFyZW50YmJveCwgY2hpbGRiYm94ICl7XG5cdFx0cmV0dXJuICggKCBwYXJlbnRiYm94WzBdIDwgY2hpbGRiYm94WzBdICkgJiYgKCBwYXJlbnRiYm94WzFdIDwgY2hpbGRiYm94WzFdICkgJiYgKCBwYXJlbnRiYm94WzJdID4gY2hpbGRiYm94WzJdICkgJiYgKCBwYXJlbnRiYm94WzNdID4gY2hpbGRiYm94WzNdICkgKTtcblx0fSwvLyBFbmQgb2YgYm91bmRpbmdib3hpbmNsdWRlcygpXG5cdFxuXHQvLyAzLiBCYXRjaCBwYXRoc2NhblxuXHR0aGlzLmJhdGNocGF0aHNjYW4gPSBmdW5jdGlvbiggbGF5ZXJzLCBwYXRob21pdCApe1xuXHRcdHZhciBicGF0aHMgPSBbXTtcblx0XHRmb3IodmFyIGsgaW4gbGF5ZXJzKXtcblx0XHRcdGlmKCFsYXllcnMuaGFzT3duUHJvcGVydHkoaykpeyBjb250aW51ZTsgfVxuXHRcdFx0YnBhdGhzW2tdID0gX3RoaXMucGF0aHNjYW4oIGxheWVyc1trXSwgcGF0aG9taXQgKTtcblx0XHR9XG5cdFx0cmV0dXJuIGJwYXRocztcblx0fSxcblx0XG5cdC8vIDQuIGludGVycG9sbGF0aW5nIGJldHdlZW4gcGF0aCBwb2ludHMgZm9yIG5vZGVzIHdpdGggOCBkaXJlY3Rpb25zICggRWFzdCwgU291dGhFYXN0LCBTLCBTVywgVywgTlcsIE4sIE5FIClcblx0dGhpcy5pbnRlcm5vZGVzID0gZnVuY3Rpb24oIHBhdGhzLCBvcHRpb25zICl7XG5cdFx0dmFyIGlucyA9IFtdLCBwYWxlbj0wLCBuZXh0aWR4PTAsIG5leHRpZHgyPTAsIHByZXZpZHg9MCwgcHJldmlkeDI9MCwgcGFjbnQsIHBjbnQ7XG5cdFx0XG5cdFx0Ly8gcGF0aHMgbG9vcFxuXHRcdGZvcihwYWNudD0wOyBwYWNudDxwYXRocy5sZW5ndGg7IHBhY250Kyspe1xuXHRcdFx0XG5cdFx0XHRpbnNbcGFjbnRdID0ge307XG5cdFx0XHRpbnNbcGFjbnRdLnBvaW50cyA9IFtdO1xuXHRcdFx0aW5zW3BhY250XS5ib3VuZGluZ2JveCA9IHBhdGhzW3BhY250XS5ib3VuZGluZ2JveDtcblx0XHRcdGluc1twYWNudF0uaG9sZWNoaWxkcmVuID0gcGF0aHNbcGFjbnRdLmhvbGVjaGlsZHJlbjtcblx0XHRcdGluc1twYWNudF0uaXNob2xlcGF0aCA9IHBhdGhzW3BhY250XS5pc2hvbGVwYXRoO1xuXHRcdFx0cGFsZW4gPSBwYXRoc1twYWNudF0ucG9pbnRzLmxlbmd0aDtcblx0XHRcdFxuXHRcdFx0Ly8gcGF0aHBvaW50cyBsb29wXG5cdFx0XHRmb3IocGNudD0wOyBwY250PHBhbGVuOyBwY250Kyspe1xuXHRcdFx0XG5cdFx0XHRcdC8vIG5leHQgYW5kIHByZXZpb3VzIHBvaW50IGluZGV4ZXNcblx0XHRcdFx0bmV4dGlkeCA9IChwY250KzEpJXBhbGVuOyBuZXh0aWR4MiA9IChwY250KzIpJXBhbGVuOyBwcmV2aWR4ID0gKHBjbnQtMStwYWxlbiklcGFsZW47IHByZXZpZHgyID0gKHBjbnQtMitwYWxlbiklcGFsZW47XG5cdFx0XHRcdFxuXHRcdFx0XHQvLyByaWdodCBhbmdsZSBlbmhhbmNlXG5cdFx0XHRcdGlmKCBvcHRpb25zLnJpZ2h0YW5nbGVlbmhhbmNlICYmIF90aGlzLnRlc3RyaWdodGFuZ2xlKCBwYXRoc1twYWNudF0sIHByZXZpZHgyLCBwcmV2aWR4LCBwY250LCBuZXh0aWR4LCBuZXh0aWR4MiApICl7XG5cdFx0XHRcdFx0XG5cdFx0XHRcdFx0Ly8gRml4IHByZXZpb3VzIGRpcmVjdGlvblxuXHRcdFx0XHRcdGlmKGluc1twYWNudF0ucG9pbnRzLmxlbmd0aCA+IDApe1xuXHRcdFx0XHRcdFx0aW5zW3BhY250XS5wb2ludHNbIGluc1twYWNudF0ucG9pbnRzLmxlbmd0aC0xIF0ubGluZXNlZ21lbnQgPSBfdGhpcy5nZXRkaXJlY3Rpb24oXG5cdFx0XHRcdFx0XHRcdFx0aW5zW3BhY250XS5wb2ludHNbIGluc1twYWNudF0ucG9pbnRzLmxlbmd0aC0xIF0ueCxcblx0XHRcdFx0XHRcdFx0XHRpbnNbcGFjbnRdLnBvaW50c1sgaW5zW3BhY250XS5wb2ludHMubGVuZ3RoLTEgXS55LFxuXHRcdFx0XHRcdFx0XHRcdHBhdGhzW3BhY250XS5wb2ludHNbcGNudF0ueCxcblx0XHRcdFx0XHRcdFx0XHRwYXRoc1twYWNudF0ucG9pbnRzW3BjbnRdLnlcblx0XHRcdFx0XHRcdFx0KTtcblx0XHRcdFx0XHR9XG5cdFx0XHRcdFx0XG5cdFx0XHRcdFx0Ly8gVGhpcyBjb3JuZXIgcG9pbnRcblx0XHRcdFx0XHRpbnNbcGFjbnRdLnBvaW50cy5wdXNoKHtcblx0XHRcdFx0XHRcdHggOiBwYXRoc1twYWNudF0ucG9pbnRzW3BjbnRdLngsXG5cdFx0XHRcdFx0XHR5IDogcGF0aHNbcGFjbnRdLnBvaW50c1twY250XS55LFxuXHRcdFx0XHRcdFx0bGluZXNlZ21lbnQgOiBfdGhpcy5nZXRkaXJlY3Rpb24oXG5cdFx0XHRcdFx0XHRcdFx0cGF0aHNbcGFjbnRdLnBvaW50c1twY250XS54LFxuXHRcdFx0XHRcdFx0XHRcdHBhdGhzW3BhY250XS5wb2ludHNbcGNudF0ueSxcblx0XHRcdFx0XHRcdFx0XHQoKCBwYXRoc1twYWNudF0ucG9pbnRzW3BjbnRdLnggKyBwYXRoc1twYWNudF0ucG9pbnRzW25leHRpZHhdLnggKSAvMiksXG5cdFx0XHRcdFx0XHRcdFx0KCggcGF0aHNbcGFjbnRdLnBvaW50c1twY250XS55ICsgcGF0aHNbcGFjbnRdLnBvaW50c1tuZXh0aWR4XS55ICkgLzIpXG5cdFx0XHRcdFx0XHRcdClcblx0XHRcdFx0XHR9KTtcblx0XHRcdFx0XHRcblx0XHRcdFx0fS8vIEVuZCBvZiByaWdodCBhbmdsZSBlbmhhbmNlXG5cdFx0XHRcdFxuXHRcdFx0XHQvLyBpbnRlcnBvbGF0ZSBiZXR3ZWVuIHR3byBwYXRoIHBvaW50c1xuXHRcdFx0XHRpbnNbcGFjbnRdLnBvaW50cy5wdXNoKHtcblx0XHRcdFx0XHR4IDogKCggcGF0aHNbcGFjbnRdLnBvaW50c1twY250XS54ICsgcGF0aHNbcGFjbnRdLnBvaW50c1tuZXh0aWR4XS54ICkgLzIpLFxuXHRcdFx0XHRcdHkgOiAoKCBwYXRoc1twYWNudF0ucG9pbnRzW3BjbnRdLnkgKyBwYXRoc1twYWNudF0ucG9pbnRzW25leHRpZHhdLnkgKSAvMiksXG5cdFx0XHRcdFx0bGluZXNlZ21lbnQgOiBfdGhpcy5nZXRkaXJlY3Rpb24oXG5cdFx0XHRcdFx0XHRcdCgoIHBhdGhzW3BhY250XS5wb2ludHNbcGNudF0ueCArIHBhdGhzW3BhY250XS5wb2ludHNbbmV4dGlkeF0ueCApIC8yKSxcblx0XHRcdFx0XHRcdFx0KCggcGF0aHNbcGFjbnRdLnBvaW50c1twY250XS55ICsgcGF0aHNbcGFjbnRdLnBvaW50c1tuZXh0aWR4XS55ICkgLzIpLFxuXHRcdFx0XHRcdFx0XHQoKCBwYXRoc1twYWNudF0ucG9pbnRzW25leHRpZHhdLnggKyBwYXRoc1twYWNudF0ucG9pbnRzW25leHRpZHgyXS54ICkgLzIpLFxuXHRcdFx0XHRcdFx0XHQoKCBwYXRoc1twYWNudF0ucG9pbnRzW25leHRpZHhdLnkgKyBwYXRoc1twYWNudF0ucG9pbnRzW25leHRpZHgyXS55ICkgLzIpXG5cdFx0XHRcdFx0XHQpXG5cdFx0XHRcdH0pO1xuXHRcdFx0XHRcblx0XHRcdH0vLyBFbmQgb2YgcGF0aHBvaW50cyBsb29wXG5cdFx0XHRcdFx0XHRcblx0XHR9Ly8gRW5kIG9mIHBhdGhzIGxvb3Bcblx0XHRcblx0XHRyZXR1cm4gaW5zO1xuXHR9LC8vIEVuZCBvZiBpbnRlcm5vZGVzKClcblx0XG5cdHRoaXMudGVzdHJpZ2h0YW5nbGUgPSBmdW5jdGlvbiggcGF0aCwgaWR4MSwgaWR4MiwgaWR4MywgaWR4NCwgaWR4NSApe1xuXHRcdHJldHVybiAoICgoIHBhdGgucG9pbnRzW2lkeDNdLnggPT09IHBhdGgucG9pbnRzW2lkeDFdLngpICYmXG5cdFx0XHRcdCAgKCBwYXRoLnBvaW50c1tpZHgzXS54ID09PSBwYXRoLnBvaW50c1tpZHgyXS54KSAmJlxuXHRcdFx0XHQgICggcGF0aC5wb2ludHNbaWR4M10ueSA9PT0gcGF0aC5wb2ludHNbaWR4NF0ueSkgJiZcblx0XHRcdFx0ICAoIHBhdGgucG9pbnRzW2lkeDNdLnkgPT09IHBhdGgucG9pbnRzW2lkeDVdLnkpXG5cdFx0XHRcdCApIHx8XG5cdFx0XHRcdCAoKCBwYXRoLnBvaW50c1tpZHgzXS55ID09PSBwYXRoLnBvaW50c1tpZHgxXS55KSAmJlxuXHRcdFx0XHQgICggcGF0aC5wb2ludHNbaWR4M10ueSA9PT0gcGF0aC5wb2ludHNbaWR4Ml0ueSkgJiZcblx0XHRcdFx0ICAoIHBhdGgucG9pbnRzW2lkeDNdLnggPT09IHBhdGgucG9pbnRzW2lkeDRdLngpICYmXG5cdFx0XHRcdCAgKCBwYXRoLnBvaW50c1tpZHgzXS54ID09PSBwYXRoLnBvaW50c1tpZHg1XS54KVxuXHRcdFx0XHQgKVxuXHRcdCk7XG5cdH0sLy8gRW5kIG9mIHRlc3RyaWdodGFuZ2xlKClcblx0XG5cdHRoaXMuZ2V0ZGlyZWN0aW9uID0gZnVuY3Rpb24oIHgxLCB5MSwgeDIsIHkyICl7XG5cdFx0dmFyIHZhbCA9IDg7XG5cdFx0aWYoeDEgPCB4Mil7XG5cdFx0XHRpZiAgICAgKHkxIDwgeTIpeyB2YWwgPSAxOyB9Ly8gU291dGhFYXN0XG5cdFx0XHRlbHNlIGlmKHkxID4geTIpeyB2YWwgPSA3OyB9Ly8gTkVcblx0XHRcdGVsc2UgICAgICAgICAgICB7IHZhbCA9IDA7IH0vLyBFXG5cdFx0fWVsc2UgaWYoeDEgPiB4Mil7XG5cdFx0XHRpZiAgICAgKHkxIDwgeTIpeyB2YWwgPSAzOyB9Ly8gU1dcblx0XHRcdGVsc2UgaWYoeTEgPiB5Mil7IHZhbCA9IDU7IH0vLyBOV1xuXHRcdFx0ZWxzZSAgICAgICAgICAgIHsgdmFsID0gNDsgfS8vIFdcblx0XHR9ZWxzZXtcblx0XHRcdGlmICAgICAoeTEgPCB5Mil7IHZhbCA9IDI7IH0vLyBTXG5cdFx0XHRlbHNlIGlmKHkxID4geTIpeyB2YWwgPSA2OyB9Ly8gTlxuXHRcdFx0ZWxzZSAgICAgICAgICAgIHsgdmFsID0gODsgfS8vIGNlbnRlciwgdGhpcyBzaG91bGQgbm90IGhhcHBlblxuXHRcdH1cblx0XHRyZXR1cm4gdmFsO1xuXHR9LC8vIEVuZCBvZiBnZXRkaXJlY3Rpb24oKVxuXHRcblx0Ly8gNC4gQmF0Y2ggaW50ZXJwb2xsYXRpb25cblx0dGhpcy5iYXRjaGludGVybm9kZXMgPSBmdW5jdGlvbiggYnBhdGhzLCBvcHRpb25zICl7XG5cdFx0dmFyIGJpbnRlcm5vZGVzID0gW107XG5cdFx0Zm9yICh2YXIgayBpbiBicGF0aHMpIHtcblx0XHRcdGlmKCFicGF0aHMuaGFzT3duUHJvcGVydHkoaykpeyBjb250aW51ZTsgfVxuXHRcdFx0YmludGVybm9kZXNba10gPSBfdGhpcy5pbnRlcm5vZGVzKGJwYXRoc1trXSwgb3B0aW9ucyk7XG5cdFx0fVxuXHRcdHJldHVybiBiaW50ZXJub2Rlcztcblx0fSxcblx0XG5cdC8vIDUuIHRyYWNlcGF0aCgpIDogcmVjdXJzaXZlbHkgdHJ5aW5nIHRvIGZpdCBzdHJhaWdodCBhbmQgcXVhZHJhdGljIHNwbGluZSBzZWdtZW50cyBvbiB0aGUgOCBkaXJlY3Rpb24gaW50ZXJub2RlIHBhdGhcblx0XG5cdC8vIDUuMS4gRmluZCBzZXF1ZW5jZXMgb2YgcG9pbnRzIHdpdGggb25seSAyIHNlZ21lbnQgdHlwZXNcblx0Ly8gNS4yLiBGaXQgYSBzdHJhaWdodCBsaW5lIG9uIHRoZSBzZXF1ZW5jZVxuXHQvLyA1LjMuIElmIHRoZSBzdHJhaWdodCBsaW5lIGZhaWxzIChkaXN0YW5jZSBlcnJvciA+IGx0cmVzKSwgZmluZCB0aGUgcG9pbnQgd2l0aCB0aGUgYmlnZ2VzdCBlcnJvclxuXHQvLyA1LjQuIEZpdCBhIHF1YWRyYXRpYyBzcGxpbmUgdGhyb3VnaCBlcnJvcnBvaW50IChwcm9qZWN0IHRoaXMgdG8gZ2V0IGNvbnRyb2xwb2ludCksIHRoZW4gbWVhc3VyZSBlcnJvcnMgb24gZXZlcnkgcG9pbnQgaW4gdGhlIHNlcXVlbmNlXG5cdC8vIDUuNS4gSWYgdGhlIHNwbGluZSBmYWlscyAoZGlzdGFuY2UgZXJyb3IgPiBxdHJlcyksIGZpbmQgdGhlIHBvaW50IHdpdGggdGhlIGJpZ2dlc3QgZXJyb3IsIHNldCBzcGxpdHBvaW50ID0gZml0dGluZyBwb2ludFxuXHQvLyA1LjYuIFNwbGl0IHNlcXVlbmNlIGFuZCByZWN1cnNpdmVseSBhcHBseSA1LjIuIC0gNS42LiB0byBzdGFydHBvaW50LXNwbGl0cG9pbnQgYW5kIHNwbGl0cG9pbnQtZW5kcG9pbnQgc2VxdWVuY2VzXG5cdFxuXHR0aGlzLnRyYWNlcGF0aCA9IGZ1bmN0aW9uKCBwYXRoLCBsdHJlcywgcXRyZXMgKXtcblx0XHR2YXIgcGNudD0wLCBzZWd0eXBlMSwgc2VndHlwZTIsIHNlcWVuZCwgc21wID0ge307XG5cdFx0c21wLnNlZ21lbnRzID0gW107XG5cdFx0c21wLmJvdW5kaW5nYm94ID0gcGF0aC5ib3VuZGluZ2JveDtcblx0XHRzbXAuaG9sZWNoaWxkcmVuID0gcGF0aC5ob2xlY2hpbGRyZW47XG5cdFx0c21wLmlzaG9sZXBhdGggPSBwYXRoLmlzaG9sZXBhdGg7XG5cdFx0XG5cdFx0d2hpbGUocGNudCA8IHBhdGgucG9pbnRzLmxlbmd0aCl7XG5cdFx0XHQvLyA1LjEuIEZpbmQgc2VxdWVuY2VzIG9mIHBvaW50cyB3aXRoIG9ubHkgMiBzZWdtZW50IHR5cGVzXG5cdFx0XHRzZWd0eXBlMSA9IHBhdGgucG9pbnRzW3BjbnRdLmxpbmVzZWdtZW50OyBzZWd0eXBlMiA9IC0xOyBzZXFlbmQ9cGNudCsxO1xuXHRcdFx0d2hpbGUoXG5cdFx0XHRcdCgocGF0aC5wb2ludHNbc2VxZW5kXS5saW5lc2VnbWVudCA9PT0gc2VndHlwZTEpIHx8IChwYXRoLnBvaW50c1tzZXFlbmRdLmxpbmVzZWdtZW50ID09PSBzZWd0eXBlMikgfHwgKHNlZ3R5cGUyID09PSAtMSkpXG5cdFx0XHRcdCYmIChzZXFlbmQgPCBwYXRoLnBvaW50cy5sZW5ndGgtMSkgKXtcblx0XHRcdFx0XG5cdFx0XHRcdGlmKChwYXRoLnBvaW50c1tzZXFlbmRdLmxpbmVzZWdtZW50IT09c2VndHlwZTEpICYmIChzZWd0eXBlMj09PS0xKSl7IHNlZ3R5cGUyID0gcGF0aC5wb2ludHNbc2VxZW5kXS5saW5lc2VnbWVudDsgfVxuXHRcdFx0XHRzZXFlbmQrKztcblx0XHRcdFx0XG5cdFx0XHR9XG5cdFx0XHRpZihzZXFlbmQgPT09IHBhdGgucG9pbnRzLmxlbmd0aC0xKXsgc2VxZW5kID0gMDsgfVxuXG5cdFx0XHQvLyA1LjIuIC0gNS42LiBTcGxpdCBzZXF1ZW5jZSBhbmQgcmVjdXJzaXZlbHkgYXBwbHkgNS4yLiAtIDUuNi4gdG8gc3RhcnRwb2ludC1zcGxpdHBvaW50IGFuZCBzcGxpdHBvaW50LWVuZHBvaW50IHNlcXVlbmNlc1xuXHRcdFx0c21wLnNlZ21lbnRzID0gc21wLnNlZ21lbnRzLmNvbmNhdCggX3RoaXMuZml0c2VxKHBhdGgsIGx0cmVzLCBxdHJlcywgcGNudCwgc2VxZW5kKSApO1xuXHRcdFx0XG5cdFx0XHQvLyBmb3J3YXJkIHBjbnQ7XG5cdFx0XHRpZihzZXFlbmQ+MCl7IHBjbnQgPSBzZXFlbmQ7IH1lbHNleyBwY250ID0gcGF0aC5wb2ludHMubGVuZ3RoOyB9XG5cdFx0XHRcblx0XHR9Ly8gRW5kIG9mIHBjbnQgbG9vcFxuXHRcdFxuXHRcdHJldHVybiBzbXA7XG5cdH0sLy8gRW5kIG9mIHRyYWNlcGF0aCgpXG5cdFx0XG5cdC8vIDUuMi4gLSA1LjYuIHJlY3Vyc2l2ZWx5IGZpdHRpbmcgYSBzdHJhaWdodCBvciBxdWFkcmF0aWMgbGluZSBzZWdtZW50IG9uIHRoaXMgc2VxdWVuY2Ugb2YgcGF0aCBub2Rlcyxcblx0Ly8gY2FsbGVkIGZyb20gdHJhY2VwYXRoKClcblx0dGhpcy5maXRzZXEgPSBmdW5jdGlvbiggcGF0aCwgbHRyZXMsIHF0cmVzLCBzZXFzdGFydCwgc2VxZW5kICl7XG5cdFx0Ly8gcmV0dXJuIGlmIGludmFsaWQgc2VxZW5kXG5cdFx0aWYoIChzZXFlbmQ+cGF0aC5wb2ludHMubGVuZ3RoKSB8fCAoc2VxZW5kPDApICl7IHJldHVybiBbXTsgfVxuXHRcdC8vIHZhcmlhYmxlc1xuXHRcdHZhciBlcnJvcnBvaW50PXNlcXN0YXJ0LCBlcnJvcnZhbD0wLCBjdXJ2ZXBhc3M9dHJ1ZSwgcHgsIHB5LCBkaXN0Mjtcblx0XHR2YXIgdGwgPSAoc2VxZW5kLXNlcXN0YXJ0KTsgaWYodGw8MCl7IHRsICs9IHBhdGgucG9pbnRzLmxlbmd0aDsgfVxuXHRcdHZhciB2eCA9IChwYXRoLnBvaW50c1tzZXFlbmRdLngtcGF0aC5wb2ludHNbc2Vxc3RhcnRdLngpIC8gdGwsXG5cdFx0XHR2eSA9IChwYXRoLnBvaW50c1tzZXFlbmRdLnktcGF0aC5wb2ludHNbc2Vxc3RhcnRdLnkpIC8gdGw7XG5cdFx0XG5cdFx0Ly8gNS4yLiBGaXQgYSBzdHJhaWdodCBsaW5lIG9uIHRoZSBzZXF1ZW5jZVxuXHRcdHZhciBwY250ID0gKHNlcXN0YXJ0KzEpICUgcGF0aC5wb2ludHMubGVuZ3RoLCBwbDtcblx0XHR3aGlsZShwY250ICE9IHNlcWVuZCl7XG5cdFx0XHRwbCA9IHBjbnQtc2Vxc3RhcnQ7IGlmKHBsPDApeyBwbCArPSBwYXRoLnBvaW50cy5sZW5ndGg7IH1cblx0XHRcdHB4ID0gcGF0aC5wb2ludHNbc2Vxc3RhcnRdLnggKyB2eCAqIHBsOyBweSA9IHBhdGgucG9pbnRzW3NlcXN0YXJ0XS55ICsgdnkgKiBwbDtcblx0XHRcdGRpc3QyID0gKHBhdGgucG9pbnRzW3BjbnRdLngtcHgpKihwYXRoLnBvaW50c1twY250XS54LXB4KSArIChwYXRoLnBvaW50c1twY250XS55LXB5KSoocGF0aC5wb2ludHNbcGNudF0ueS1weSk7XG5cdFx0XHRpZihkaXN0Mj5sdHJlcyl7Y3VydmVwYXNzPWZhbHNlO31cblx0XHRcdGlmKGRpc3QyPmVycm9ydmFsKXsgZXJyb3Jwb2ludD1wY250OyBlcnJvcnZhbD1kaXN0MjsgfVxuXHRcdFx0cGNudCA9IChwY250KzEpJXBhdGgucG9pbnRzLmxlbmd0aDtcblx0XHR9XG5cdFx0Ly8gcmV0dXJuIHN0cmFpZ2h0IGxpbmUgaWYgZml0c1xuXHRcdGlmKGN1cnZlcGFzcyl7IHJldHVybiBbeyB0eXBlOidMJywgeDE6cGF0aC5wb2ludHNbc2Vxc3RhcnRdLngsIHkxOnBhdGgucG9pbnRzW3NlcXN0YXJ0XS55LCB4MjpwYXRoLnBvaW50c1tzZXFlbmRdLngsIHkyOnBhdGgucG9pbnRzW3NlcWVuZF0ueSB9XTsgfVxuXHRcdFxuXHRcdC8vIDUuMy4gSWYgdGhlIHN0cmFpZ2h0IGxpbmUgZmFpbHMgKGRpc3RhbmNlIGVycm9yPmx0cmVzKSwgZmluZCB0aGUgcG9pbnQgd2l0aCB0aGUgYmlnZ2VzdCBlcnJvclxuXHRcdHZhciBmaXRwb2ludCA9IGVycm9ycG9pbnQ7IGN1cnZlcGFzcyA9IHRydWU7IGVycm9ydmFsID0gMDtcblx0XHRcblx0XHQvLyA1LjQuIEZpdCBhIHF1YWRyYXRpYyBzcGxpbmUgdGhyb3VnaCB0aGlzIHBvaW50LCBtZWFzdXJlIGVycm9ycyBvbiBldmVyeSBwb2ludCBpbiB0aGUgc2VxdWVuY2Vcblx0XHQvLyBoZWxwZXJzIGFuZCBwcm9qZWN0aW5nIHRvIGdldCBjb250cm9sIHBvaW50XG5cdFx0dmFyIHQ9KGZpdHBvaW50LXNlcXN0YXJ0KS90bCwgdDE9KDEtdCkqKDEtdCksIHQyPTIqKDEtdCkqdCwgdDM9dCp0O1xuXHRcdHZhciBjcHggPSAodDEqcGF0aC5wb2ludHNbc2Vxc3RhcnRdLnggKyB0MypwYXRoLnBvaW50c1tzZXFlbmRdLnggLSBwYXRoLnBvaW50c1tmaXRwb2ludF0ueCkvLXQyICxcblx0XHRcdGNweSA9ICh0MSpwYXRoLnBvaW50c1tzZXFzdGFydF0ueSArIHQzKnBhdGgucG9pbnRzW3NlcWVuZF0ueSAtIHBhdGgucG9pbnRzW2ZpdHBvaW50XS55KS8tdDIgO1xuXHRcdFxuXHRcdC8vIENoZWNrIGV2ZXJ5IHBvaW50XG5cdFx0cGNudCA9IHNlcXN0YXJ0KzE7XG5cdFx0d2hpbGUocGNudCAhPSBzZXFlbmQpe1xuXHRcdFx0dD0ocGNudC1zZXFzdGFydCkvdGw7IHQxPSgxLXQpKigxLXQpOyB0Mj0yKigxLXQpKnQ7IHQzPXQqdDtcblx0XHRcdHB4ID0gdDEgKiBwYXRoLnBvaW50c1tzZXFzdGFydF0ueCArIHQyICogY3B4ICsgdDMgKiBwYXRoLnBvaW50c1tzZXFlbmRdLng7XG5cdFx0XHRweSA9IHQxICogcGF0aC5wb2ludHNbc2Vxc3RhcnRdLnkgKyB0MiAqIGNweSArIHQzICogcGF0aC5wb2ludHNbc2VxZW5kXS55O1xuXHRcdFx0XG5cdFx0XHRkaXN0MiA9IChwYXRoLnBvaW50c1twY250XS54LXB4KSoocGF0aC5wb2ludHNbcGNudF0ueC1weCkgKyAocGF0aC5wb2ludHNbcGNudF0ueS1weSkqKHBhdGgucG9pbnRzW3BjbnRdLnktcHkpO1xuXHRcdFx0XG5cdFx0XHRpZihkaXN0Mj5xdHJlcyl7Y3VydmVwYXNzPWZhbHNlO31cblx0XHRcdGlmKGRpc3QyPmVycm9ydmFsKXsgZXJyb3Jwb2ludD1wY250OyBlcnJvcnZhbD1kaXN0MjsgfVxuXHRcdFx0cGNudCA9IChwY250KzEpJXBhdGgucG9pbnRzLmxlbmd0aDtcblx0XHR9XG5cdFx0Ly8gcmV0dXJuIHNwbGluZSBpZiBmaXRzXG5cdFx0aWYoY3VydmVwYXNzKXsgcmV0dXJuIFt7IHR5cGU6J1EnLCB4MTpwYXRoLnBvaW50c1tzZXFzdGFydF0ueCwgeTE6cGF0aC5wb2ludHNbc2Vxc3RhcnRdLnksIHgyOmNweCwgeTI6Y3B5LCB4MzpwYXRoLnBvaW50c1tzZXFlbmRdLngsIHkzOnBhdGgucG9pbnRzW3NlcWVuZF0ueSB9XTsgfVxuXHRcdC8vIDUuNS4gSWYgdGhlIHNwbGluZSBmYWlscyAoZGlzdGFuY2UgZXJyb3I+cXRyZXMpLCBmaW5kIHRoZSBwb2ludCB3aXRoIHRoZSBiaWdnZXN0IGVycm9yXG5cdFx0dmFyIHNwbGl0cG9pbnQgPSBmaXRwb2ludDsgLy8gRWFybGllcjogTWF0aC5mbG9vcigoZml0cG9pbnQgKyBlcnJvcnBvaW50KS8yKTtcblx0XHRcblx0XHQvLyA1LjYuIFNwbGl0IHNlcXVlbmNlIGFuZCByZWN1cnNpdmVseSBhcHBseSA1LjIuIC0gNS42LiB0byBzdGFydHBvaW50LXNwbGl0cG9pbnQgYW5kIHNwbGl0cG9pbnQtZW5kcG9pbnQgc2VxdWVuY2VzXG5cdFx0cmV0dXJuIF90aGlzLmZpdHNlcSggcGF0aCwgbHRyZXMsIHF0cmVzLCBzZXFzdGFydCwgc3BsaXRwb2ludCApLmNvbmNhdChcblx0XHRcdFx0X3RoaXMuZml0c2VxKCBwYXRoLCBsdHJlcywgcXRyZXMsIHNwbGl0cG9pbnQsIHNlcWVuZCApICk7XG5cdFx0XG5cdH0sLy8gRW5kIG9mIGZpdHNlcSgpXG5cdFxuXHQvLyA1LiBCYXRjaCB0cmFjaW5nIHBhdGhzXG5cdHRoaXMuYmF0Y2h0cmFjZXBhdGhzID0gZnVuY3Rpb24oaW50ZXJub2RlcGF0aHMsbHRyZXMscXRyZXMpe1xuXHRcdHZhciBidHJhY2VkcGF0aHMgPSBbXTtcblx0XHRmb3IodmFyIGsgaW4gaW50ZXJub2RlcGF0aHMpe1xuXHRcdFx0aWYoIWludGVybm9kZXBhdGhzLmhhc093blByb3BlcnR5KGspKXsgY29udGludWU7IH1cblx0XHRcdGJ0cmFjZWRwYXRocy5wdXNoKCBfdGhpcy50cmFjZXBhdGgoaW50ZXJub2RlcGF0aHNba10sbHRyZXMscXRyZXMpICk7XG5cdFx0fVxuXHRcdHJldHVybiBidHJhY2VkcGF0aHM7XG5cdH0sXG5cdFxuXHQvLyA1LiBCYXRjaCB0cmFjaW5nIGxheWVyc1xuXHR0aGlzLmJhdGNodHJhY2VsYXllcnMgPSBmdW5jdGlvbihiaW50ZXJub2RlcywgbHRyZXMsIHF0cmVzKXtcblx0XHR2YXIgYnRiaXMgPSBbXTtcblx0XHRmb3IodmFyIGsgaW4gYmludGVybm9kZXMpe1xuXHRcdFx0aWYoIWJpbnRlcm5vZGVzLmhhc093blByb3BlcnR5KGspKXsgY29udGludWU7IH1cblx0XHRcdGJ0YmlzW2tdID0gX3RoaXMuYmF0Y2h0cmFjZXBhdGhzKGJpbnRlcm5vZGVzW2tdLCBsdHJlcywgcXRyZXMpO1xuXHRcdH1cblx0XHRyZXR1cm4gYnRiaXM7XG5cdH0sXG5cdFxuXHQvLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy9cblx0Ly9cblx0Ly8gIFNWRyBEcmF3aW5nIGZ1bmN0aW9uc1xuXHQvL1xuXHQvLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy9cblx0XG5cdC8vIFJvdW5kaW5nIHRvIGdpdmVuIGRlY2ltYWxzIGh0dHBzOi8vc3RhY2tvdmVyZmxvdy5jb20vcXVlc3Rpb25zLzExODMyOTE0L3JvdW5kLXRvLWF0LW1vc3QtMi1kZWNpbWFsLXBsYWNlcy1pbi1qYXZhc2NyaXB0XG5cdHRoaXMucm91bmR0b2RlYyA9IGZ1bmN0aW9uKHZhbCxwbGFjZXMpeyByZXR1cm4gK3ZhbC50b0ZpeGVkKHBsYWNlcyk7IH0sXG5cdFxuXHQvLyBHZXR0aW5nIFNWRyBwYXRoIGVsZW1lbnQgc3RyaW5nIGZyb20gYSB0cmFjZWQgcGF0aFxuXHR0aGlzLnN2Z3BhdGhzdHJpbmcgPSBmdW5jdGlvbiggdHJhY2VkYXRhLCBsbnVtLCBwYXRobnVtLCBvcHRpb25zICl7XG5cdFx0XG5cdFx0dmFyIGxheWVyID0gdHJhY2VkYXRhLmxheWVyc1tsbnVtXSwgc21wID0gbGF5ZXJbcGF0aG51bV0sIHN0cj0nJywgcGNudDtcblx0XHRcblx0XHQvLyBMaW5lIGZpbHRlclxuXHRcdGlmKG9wdGlvbnMubGluZWZpbHRlciAmJiAoc21wLnNlZ21lbnRzLmxlbmd0aCA8IDMpKXsgcmV0dXJuIHN0cjsgfVxuXHRcdFxuXHRcdC8vIFN0YXJ0aW5nIHBhdGggZWxlbWVudCwgZGVzYyBjb250YWlucyBsYXllciBhbmQgcGF0aCBudW1iZXJcblx0XHRzdHIgPSAnPHBhdGggJytcblx0XHRcdCggb3B0aW9ucy5kZXNjID8gKCdkZXNjPVwibCAnK2xudW0rJyBwICcrcGF0aG51bSsnXCIgJykgOiAnJyApICtcblx0XHRcdF90aGlzLnRvc3ZnY29sb3JzdHIodHJhY2VkYXRhLnBhbGV0dGVbbG51bV0sIG9wdGlvbnMpICtcblx0XHRcdCdkPVwiJztcblx0XHRcblx0XHQvLyBDcmVhdGluZyBub24taG9sZSBwYXRoIHN0cmluZ1xuXHRcdGlmKCBvcHRpb25zLnJvdW5kY29vcmRzID09PSAtMSApe1xuXHRcdFx0c3RyICs9ICdNICcrIHNtcC5zZWdtZW50c1swXS54MSAqIG9wdGlvbnMuc2NhbGUgKycgJysgc21wLnNlZ21lbnRzWzBdLnkxICogb3B0aW9ucy5zY2FsZSArJyAnO1xuXHRcdFx0Zm9yKHBjbnQ9MDsgcGNudDxzbXAuc2VnbWVudHMubGVuZ3RoOyBwY250Kyspe1xuXHRcdFx0XHRzdHIgKz0gc21wLnNlZ21lbnRzW3BjbnRdLnR5cGUgKycgJysgc21wLnNlZ21lbnRzW3BjbnRdLngyICogb3B0aW9ucy5zY2FsZSArJyAnKyBzbXAuc2VnbWVudHNbcGNudF0ueTIgKiBvcHRpb25zLnNjYWxlICsnICc7XG5cdFx0XHRcdGlmKHNtcC5zZWdtZW50c1twY250XS5oYXNPd25Qcm9wZXJ0eSgneDMnKSl7XG5cdFx0XHRcdFx0c3RyICs9IHNtcC5zZWdtZW50c1twY250XS54MyAqIG9wdGlvbnMuc2NhbGUgKycgJysgc21wLnNlZ21lbnRzW3BjbnRdLnkzICogb3B0aW9ucy5zY2FsZSArJyAnO1xuXHRcdFx0XHR9XG5cdFx0XHR9XG5cdFx0XHRzdHIgKz0gJ1ogJztcblx0XHR9ZWxzZXtcblx0XHRcdHN0ciArPSAnTSAnKyBfdGhpcy5yb3VuZHRvZGVjKCBzbXAuc2VnbWVudHNbMF0ueDEgKiBvcHRpb25zLnNjYWxlLCBvcHRpb25zLnJvdW5kY29vcmRzICkgKycgJysgX3RoaXMucm91bmR0b2RlYyggc21wLnNlZ21lbnRzWzBdLnkxICogb3B0aW9ucy5zY2FsZSwgb3B0aW9ucy5yb3VuZGNvb3JkcyApICsnICc7XG5cdFx0XHRmb3IocGNudD0wOyBwY250PHNtcC5zZWdtZW50cy5sZW5ndGg7IHBjbnQrKyl7XG5cdFx0XHRcdHN0ciArPSBzbXAuc2VnbWVudHNbcGNudF0udHlwZSArJyAnKyBfdGhpcy5yb3VuZHRvZGVjKCBzbXAuc2VnbWVudHNbcGNudF0ueDIgKiBvcHRpb25zLnNjYWxlLCBvcHRpb25zLnJvdW5kY29vcmRzICkgKycgJysgX3RoaXMucm91bmR0b2RlYyggc21wLnNlZ21lbnRzW3BjbnRdLnkyICogb3B0aW9ucy5zY2FsZSwgb3B0aW9ucy5yb3VuZGNvb3JkcyApICsnICc7XG5cdFx0XHRcdGlmKHNtcC5zZWdtZW50c1twY250XS5oYXNPd25Qcm9wZXJ0eSgneDMnKSl7XG5cdFx0XHRcdFx0c3RyICs9IF90aGlzLnJvdW5kdG9kZWMoIHNtcC5zZWdtZW50c1twY250XS54MyAqIG9wdGlvbnMuc2NhbGUsIG9wdGlvbnMucm91bmRjb29yZHMgKSArJyAnKyBfdGhpcy5yb3VuZHRvZGVjKCBzbXAuc2VnbWVudHNbcGNudF0ueTMgKiBvcHRpb25zLnNjYWxlLCBvcHRpb25zLnJvdW5kY29vcmRzICkgKycgJztcblx0XHRcdFx0fVxuXHRcdFx0fVxuXHRcdFx0c3RyICs9ICdaICc7XG5cdFx0fS8vIEVuZCBvZiBjcmVhdGluZyBub24taG9sZSBwYXRoIHN0cmluZ1xuXHRcdFxuXHRcdC8vIEhvbGUgY2hpbGRyZW5cblx0XHRmb3IoIHZhciBoY250PTA7IGhjbnQgPCBzbXAuaG9sZWNoaWxkcmVuLmxlbmd0aDsgaGNudCsrKXtcblx0XHRcdHZhciBoc21wID0gbGF5ZXJbIHNtcC5ob2xlY2hpbGRyZW5baGNudF0gXTtcblx0XHRcdC8vIENyZWF0aW5nIGhvbGUgcGF0aCBzdHJpbmdcblx0XHRcdGlmKCBvcHRpb25zLnJvdW5kY29vcmRzID09PSAtMSApe1xuXHRcdFx0XHRcblx0XHRcdFx0aWYoaHNtcC5zZWdtZW50c1sgaHNtcC5zZWdtZW50cy5sZW5ndGgtMSBdLmhhc093blByb3BlcnR5KCd4MycpKXtcblx0XHRcdFx0XHRzdHIgKz0gJ00gJysgaHNtcC5zZWdtZW50c1sgaHNtcC5zZWdtZW50cy5sZW5ndGgtMSBdLngzICogb3B0aW9ucy5zY2FsZSArJyAnKyBoc21wLnNlZ21lbnRzWyBoc21wLnNlZ21lbnRzLmxlbmd0aC0xIF0ueTMgKiBvcHRpb25zLnNjYWxlICsnICc7XG5cdFx0XHRcdH1lbHNle1xuXHRcdFx0XHRcdHN0ciArPSAnTSAnKyBoc21wLnNlZ21lbnRzWyBoc21wLnNlZ21lbnRzLmxlbmd0aC0xIF0ueDIgKiBvcHRpb25zLnNjYWxlICsnICcrIGhzbXAuc2VnbWVudHNbIGhzbXAuc2VnbWVudHMubGVuZ3RoLTEgXS55MiAqIG9wdGlvbnMuc2NhbGUgKycgJztcblx0XHRcdFx0fVxuXHRcdFx0XHRcblx0XHRcdFx0Zm9yKHBjbnQgPSBoc21wLnNlZ21lbnRzLmxlbmd0aC0xOyBwY250ID49IDA7IHBjbnQtLSl7XG5cdFx0XHRcdFx0c3RyICs9IGhzbXAuc2VnbWVudHNbcGNudF0udHlwZSArJyAnO1xuXHRcdFx0XHRcdGlmKGhzbXAuc2VnbWVudHNbcGNudF0uaGFzT3duUHJvcGVydHkoJ3gzJykpe1xuXHRcdFx0XHRcdFx0c3RyICs9IGhzbXAuc2VnbWVudHNbcGNudF0ueDIgKiBvcHRpb25zLnNjYWxlICsnICcrIGhzbXAuc2VnbWVudHNbcGNudF0ueTIgKiBvcHRpb25zLnNjYWxlICsnICc7XG5cdFx0XHRcdFx0fVxuXHRcdFx0XHRcdFxuXHRcdFx0XHRcdHN0ciArPSBoc21wLnNlZ21lbnRzW3BjbnRdLngxICogb3B0aW9ucy5zY2FsZSArJyAnKyBoc21wLnNlZ21lbnRzW3BjbnRdLnkxICogb3B0aW9ucy5zY2FsZSArJyAnO1xuXHRcdFx0XHR9XG5cdFx0XHRcdFxuXHRcdFx0fWVsc2V7XG5cdFx0XHRcdFxuXHRcdFx0XHRpZihoc21wLnNlZ21lbnRzWyBoc21wLnNlZ21lbnRzLmxlbmd0aC0xIF0uaGFzT3duUHJvcGVydHkoJ3gzJykpe1xuXHRcdFx0XHRcdHN0ciArPSAnTSAnKyBfdGhpcy5yb3VuZHRvZGVjKCBoc21wLnNlZ21lbnRzWyBoc21wLnNlZ21lbnRzLmxlbmd0aC0xIF0ueDMgKiBvcHRpb25zLnNjYWxlICkgKycgJysgX3RoaXMucm91bmR0b2RlYyggaHNtcC5zZWdtZW50c1sgaHNtcC5zZWdtZW50cy5sZW5ndGgtMSBdLnkzICogb3B0aW9ucy5zY2FsZSApICsnICc7XG5cdFx0XHRcdH1lbHNle1xuXHRcdFx0XHRcdHN0ciArPSAnTSAnKyBfdGhpcy5yb3VuZHRvZGVjKCBoc21wLnNlZ21lbnRzWyBoc21wLnNlZ21lbnRzLmxlbmd0aC0xIF0ueDIgKiBvcHRpb25zLnNjYWxlICkgKycgJysgX3RoaXMucm91bmR0b2RlYyggaHNtcC5zZWdtZW50c1sgaHNtcC5zZWdtZW50cy5sZW5ndGgtMSBdLnkyICogb3B0aW9ucy5zY2FsZSApICsnICc7XG5cdFx0XHRcdH1cblx0XHRcdFx0XG5cdFx0XHRcdGZvcihwY250ID0gaHNtcC5zZWdtZW50cy5sZW5ndGgtMTsgcGNudCA+PSAwOyBwY250LS0pe1xuXHRcdFx0XHRcdHN0ciArPSBoc21wLnNlZ21lbnRzW3BjbnRdLnR5cGUgKycgJztcblx0XHRcdFx0XHRpZihoc21wLnNlZ21lbnRzW3BjbnRdLmhhc093blByb3BlcnR5KCd4MycpKXtcblx0XHRcdFx0XHRcdHN0ciArPSBfdGhpcy5yb3VuZHRvZGVjKCBoc21wLnNlZ21lbnRzW3BjbnRdLngyICogb3B0aW9ucy5zY2FsZSApICsnICcrIF90aGlzLnJvdW5kdG9kZWMoIGhzbXAuc2VnbWVudHNbcGNudF0ueTIgKiBvcHRpb25zLnNjYWxlICkgKycgJztcblx0XHRcdFx0XHR9XG5cdFx0XHRcdFx0c3RyICs9IF90aGlzLnJvdW5kdG9kZWMoIGhzbXAuc2VnbWVudHNbcGNudF0ueDEgKiBvcHRpb25zLnNjYWxlICkgKycgJysgX3RoaXMucm91bmR0b2RlYyggaHNtcC5zZWdtZW50c1twY250XS55MSAqIG9wdGlvbnMuc2NhbGUgKSArJyAnO1xuXHRcdFx0XHR9XG5cdFx0XHRcdFxuXHRcdFx0XHRcblx0XHRcdH0vLyBFbmQgb2YgY3JlYXRpbmcgaG9sZSBwYXRoIHN0cmluZ1xuXHRcdFx0XG5cdFx0XHRzdHIgKz0gJ1ogJzsgLy8gQ2xvc2UgcGF0aFxuXHRcdFx0XG5cdFx0fS8vIEVuZCBvZiBob2xlcGF0aCBjaGVja1xuXHRcdFxuXHRcdC8vIENsb3NpbmcgcGF0aCBlbGVtZW50XG5cdFx0c3RyICs9ICdcIiAvPic7XG5cdFx0XG5cdFx0Ly8gUmVuZGVyaW5nIGNvbnRyb2wgcG9pbnRzXG5cdFx0aWYob3B0aW9ucy5sY3ByIHx8IG9wdGlvbnMucWNwcil7XG5cdFx0XHRmb3IocGNudD0wOyBwY250PHNtcC5zZWdtZW50cy5sZW5ndGg7IHBjbnQrKyl7XG5cdFx0XHRcdGlmKCBzbXAuc2VnbWVudHNbcGNudF0uaGFzT3duUHJvcGVydHkoJ3gzJykgJiYgb3B0aW9ucy5xY3ByICl7XG5cdFx0XHRcdFx0c3RyICs9ICc8Y2lyY2xlIGN4PVwiJysgc21wLnNlZ21lbnRzW3BjbnRdLngyICogb3B0aW9ucy5zY2FsZSArJ1wiIGN5PVwiJysgc21wLnNlZ21lbnRzW3BjbnRdLnkyICogb3B0aW9ucy5zY2FsZSArJ1wiIHI9XCInKyBvcHRpb25zLnFjcHIgKydcIiBmaWxsPVwiY3lhblwiIHN0cm9rZS13aWR0aD1cIicrIG9wdGlvbnMucWNwciAqIDAuMiArJ1wiIHN0cm9rZT1cImJsYWNrXCIgLz4nO1xuXHRcdFx0XHRcdHN0ciArPSAnPGNpcmNsZSBjeD1cIicrIHNtcC5zZWdtZW50c1twY250XS54MyAqIG9wdGlvbnMuc2NhbGUgKydcIiBjeT1cIicrIHNtcC5zZWdtZW50c1twY250XS55MyAqIG9wdGlvbnMuc2NhbGUgKydcIiByPVwiJysgb3B0aW9ucy5xY3ByICsnXCIgZmlsbD1cIndoaXRlXCIgc3Ryb2tlLXdpZHRoPVwiJysgb3B0aW9ucy5xY3ByICogMC4yICsnXCIgc3Ryb2tlPVwiYmxhY2tcIiAvPic7XG5cdFx0XHRcdFx0c3RyICs9ICc8bGluZSB4MT1cIicrIHNtcC5zZWdtZW50c1twY250XS54MSAqIG9wdGlvbnMuc2NhbGUgKydcIiB5MT1cIicrIHNtcC5zZWdtZW50c1twY250XS55MSAqIG9wdGlvbnMuc2NhbGUgKydcIiB4Mj1cIicrIHNtcC5zZWdtZW50c1twY250XS54MiAqIG9wdGlvbnMuc2NhbGUgKydcIiB5Mj1cIicrIHNtcC5zZWdtZW50c1twY250XS55MiAqIG9wdGlvbnMuc2NhbGUgKydcIiBzdHJva2Utd2lkdGg9XCInKyBvcHRpb25zLnFjcHIgKiAwLjIgKydcIiBzdHJva2U9XCJjeWFuXCIgLz4nO1xuXHRcdFx0XHRcdHN0ciArPSAnPGxpbmUgeDE9XCInKyBzbXAuc2VnbWVudHNbcGNudF0ueDIgKiBvcHRpb25zLnNjYWxlICsnXCIgeTE9XCInKyBzbXAuc2VnbWVudHNbcGNudF0ueTIgKiBvcHRpb25zLnNjYWxlICsnXCIgeDI9XCInKyBzbXAuc2VnbWVudHNbcGNudF0ueDMgKiBvcHRpb25zLnNjYWxlICsnXCIgeTI9XCInKyBzbXAuc2VnbWVudHNbcGNudF0ueTMgKiBvcHRpb25zLnNjYWxlICsnXCIgc3Ryb2tlLXdpZHRoPVwiJysgb3B0aW9ucy5xY3ByICogMC4yICsnXCIgc3Ryb2tlPVwiY3lhblwiIC8+Jztcblx0XHRcdFx0fVxuXHRcdFx0XHRpZiggKCFzbXAuc2VnbWVudHNbcGNudF0uaGFzT3duUHJvcGVydHkoJ3gzJykpICYmIG9wdGlvbnMubGNwcil7XG5cdFx0XHRcdFx0c3RyICs9ICc8Y2lyY2xlIGN4PVwiJysgc21wLnNlZ21lbnRzW3BjbnRdLngyICogb3B0aW9ucy5zY2FsZSArJ1wiIGN5PVwiJysgc21wLnNlZ21lbnRzW3BjbnRdLnkyICogb3B0aW9ucy5zY2FsZSArJ1wiIHI9XCInKyBvcHRpb25zLmxjcHIgKydcIiBmaWxsPVwid2hpdGVcIiBzdHJva2Utd2lkdGg9XCInKyBvcHRpb25zLmxjcHIgKiAwLjIgKydcIiBzdHJva2U9XCJibGFja1wiIC8+Jztcblx0XHRcdFx0fVxuXHRcdFx0fVxuXHRcdFx0XG5cdFx0XHQvLyBIb2xlIGNoaWxkcmVuIGNvbnRyb2wgcG9pbnRzXG5cdFx0XHRmb3IoIHZhciBoY250PTA7IGhjbnQgPCBzbXAuaG9sZWNoaWxkcmVuLmxlbmd0aDsgaGNudCsrKXtcblx0XHRcdFx0dmFyIGhzbXAgPSBsYXllclsgc21wLmhvbGVjaGlsZHJlbltoY250XSBdO1xuXHRcdFx0XHRmb3IocGNudD0wOyBwY250PGhzbXAuc2VnbWVudHMubGVuZ3RoOyBwY250Kyspe1xuXHRcdFx0XHRcdGlmKCBoc21wLnNlZ21lbnRzW3BjbnRdLmhhc093blByb3BlcnR5KCd4MycpICYmIG9wdGlvbnMucWNwciApe1xuXHRcdFx0XHRcdFx0c3RyICs9ICc8Y2lyY2xlIGN4PVwiJysgaHNtcC5zZWdtZW50c1twY250XS54MiAqIG9wdGlvbnMuc2NhbGUgKydcIiBjeT1cIicrIGhzbXAuc2VnbWVudHNbcGNudF0ueTIgKiBvcHRpb25zLnNjYWxlICsnXCIgcj1cIicrIG9wdGlvbnMucWNwciArJ1wiIGZpbGw9XCJjeWFuXCIgc3Ryb2tlLXdpZHRoPVwiJysgb3B0aW9ucy5xY3ByICogMC4yICsnXCIgc3Ryb2tlPVwiYmxhY2tcIiAvPic7XG5cdFx0XHRcdFx0XHRzdHIgKz0gJzxjaXJjbGUgY3g9XCInKyBoc21wLnNlZ21lbnRzW3BjbnRdLngzICogb3B0aW9ucy5zY2FsZSArJ1wiIGN5PVwiJysgaHNtcC5zZWdtZW50c1twY250XS55MyAqIG9wdGlvbnMuc2NhbGUgKydcIiByPVwiJysgb3B0aW9ucy5xY3ByICsnXCIgZmlsbD1cIndoaXRlXCIgc3Ryb2tlLXdpZHRoPVwiJysgb3B0aW9ucy5xY3ByICogMC4yICsnXCIgc3Ryb2tlPVwiYmxhY2tcIiAvPic7XG5cdFx0XHRcdFx0XHRzdHIgKz0gJzxsaW5lIHgxPVwiJysgaHNtcC5zZWdtZW50c1twY250XS54MSAqIG9wdGlvbnMuc2NhbGUgKydcIiB5MT1cIicrIGhzbXAuc2VnbWVudHNbcGNudF0ueTEgKiBvcHRpb25zLnNjYWxlICsnXCIgeDI9XCInKyBoc21wLnNlZ21lbnRzW3BjbnRdLngyICogb3B0aW9ucy5zY2FsZSArJ1wiIHkyPVwiJysgaHNtcC5zZWdtZW50c1twY250XS55MiAqIG9wdGlvbnMuc2NhbGUgKydcIiBzdHJva2Utd2lkdGg9XCInKyBvcHRpb25zLnFjcHIgKiAwLjIgKydcIiBzdHJva2U9XCJjeWFuXCIgLz4nO1xuXHRcdFx0XHRcdFx0c3RyICs9ICc8bGluZSB4MT1cIicrIGhzbXAuc2VnbWVudHNbcGNudF0ueDIgKiBvcHRpb25zLnNjYWxlICsnXCIgeTE9XCInKyBoc21wLnNlZ21lbnRzW3BjbnRdLnkyICogb3B0aW9ucy5zY2FsZSArJ1wiIHgyPVwiJysgaHNtcC5zZWdtZW50c1twY250XS54MyAqIG9wdGlvbnMuc2NhbGUgKydcIiB5Mj1cIicrIGhzbXAuc2VnbWVudHNbcGNudF0ueTMgKiBvcHRpb25zLnNjYWxlICsnXCIgc3Ryb2tlLXdpZHRoPVwiJysgb3B0aW9ucy5xY3ByICogMC4yICsnXCIgc3Ryb2tlPVwiY3lhblwiIC8+Jztcblx0XHRcdFx0XHR9XG5cdFx0XHRcdFx0aWYoICghaHNtcC5zZWdtZW50c1twY250XS5oYXNPd25Qcm9wZXJ0eSgneDMnKSkgJiYgb3B0aW9ucy5sY3ByKXtcblx0XHRcdFx0XHRcdHN0ciArPSAnPGNpcmNsZSBjeD1cIicrIGhzbXAuc2VnbWVudHNbcGNudF0ueDIgKiBvcHRpb25zLnNjYWxlICsnXCIgY3k9XCInKyBoc21wLnNlZ21lbnRzW3BjbnRdLnkyICogb3B0aW9ucy5zY2FsZSArJ1wiIHI9XCInKyBvcHRpb25zLmxjcHIgKydcIiBmaWxsPVwid2hpdGVcIiBzdHJva2Utd2lkdGg9XCInKyBvcHRpb25zLmxjcHIgKiAwLjIgKydcIiBzdHJva2U9XCJibGFja1wiIC8+Jztcblx0XHRcdFx0XHR9XG5cdFx0XHRcdH1cblx0XHRcdH1cblx0XHR9Ly8gRW5kIG9mIFJlbmRlcmluZyBjb250cm9sIHBvaW50c1xuXHRcdFx0XG5cdFx0cmV0dXJuIHN0cjtcblx0XHRcblx0fSwvLyBFbmQgb2Ygc3ZncGF0aHN0cmluZygpXG5cdFxuXHQvLyBDb252ZXJ0aW5nIHRyYWNlZGF0YSB0byBhbiBTVkcgc3RyaW5nXG5cdHRoaXMuZ2V0c3Znc3RyaW5nID0gZnVuY3Rpb24oIHRyYWNlZGF0YSwgb3B0aW9ucyApe1xuXHRcdFxuXHRcdG9wdGlvbnMgPSBfdGhpcy5jaGVja29wdGlvbnMob3B0aW9ucyk7XG5cdFx0XG5cdFx0dmFyIHcgPSB0cmFjZWRhdGEud2lkdGggKiBvcHRpb25zLnNjYWxlLCBoID0gdHJhY2VkYXRhLmhlaWdodCAqIG9wdGlvbnMuc2NhbGU7XG5cdFx0XG5cdFx0Ly8gU1ZHIHN0YXJ0XG5cdFx0dmFyIHN2Z3N0ciA9ICc8c3ZnICcgKyAob3B0aW9ucy52aWV3Ym94ID8gKCd2aWV3Qm94PVwiMCAwICcrdysnICcraCsnXCIgJykgOiAoJ3dpZHRoPVwiJyt3KydcIiBoZWlnaHQ9XCInK2grJ1wiICcpKSArXG5cdFx0XHQndmVyc2lvbj1cIjEuMVwiIHhtbG5zPVwiaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmdcIiBkZXNjPVwiQ3JlYXRlZCB3aXRoIGltYWdldHJhY2VyLmpzIHZlcnNpb24gJytfdGhpcy52ZXJzaW9ubnVtYmVyKydcIiA+JztcblxuXHRcdC8vIERyYXdpbmc6IExheWVycyBhbmQgUGF0aHMgbG9vcHNcblx0XHRmb3IodmFyIGxjbnQ9MDsgbGNudCA8IHRyYWNlZGF0YS5sYXllcnMubGVuZ3RoOyBsY250Kyspe1xuXHRcdFx0Zm9yKHZhciBwY250PTA7IHBjbnQgPCB0cmFjZWRhdGEubGF5ZXJzW2xjbnRdLmxlbmd0aDsgcGNudCsrKXtcblx0XHRcdFx0XG5cdFx0XHRcdC8vIEFkZGluZyBTVkcgPHBhdGg+IHN0cmluZ1xuXHRcdFx0XHRpZiggIXRyYWNlZGF0YS5sYXllcnNbbGNudF1bcGNudF0uaXNob2xlcGF0aCApe1xuXHRcdFx0XHRcdHN2Z3N0ciArPSBfdGhpcy5zdmdwYXRoc3RyaW5nKCB0cmFjZWRhdGEsIGxjbnQsIHBjbnQsIG9wdGlvbnMgKTtcblx0XHRcdFx0fVxuXHRcdFx0XHRcdFxuXHRcdFx0fS8vIEVuZCBvZiBwYXRocyBsb29wXG5cdFx0fS8vIEVuZCBvZiBsYXllcnMgbG9vcFxuXHRcdFxuXHRcdC8vIFNWRyBFbmRcblx0XHRzdmdzdHIrPSc8L3N2Zz4nO1xuXHRcdFxuXHRcdHJldHVybiBzdmdzdHI7XG5cdFx0XG5cdH0sLy8gRW5kIG9mIGdldHN2Z3N0cmluZygpXG5cdFxuXHQvLyBDb21wYXJhdG9yIGZvciBudW1lcmljIEFycmF5LnNvcnRcblx0dGhpcy5jb21wYXJlTnVtYmVycyA9IGZ1bmN0aW9uKGEsYil7IHJldHVybiBhIC0gYjsgfSxcblx0XG5cdC8vIENvbnZlcnQgY29sb3Igb2JqZWN0IHRvIHJnYmEgc3RyaW5nXG5cdHRoaXMudG9yZ2Jhc3RyID0gZnVuY3Rpb24oYyl7IHJldHVybiAncmdiYSgnK2MucisnLCcrYy5nKycsJytjLmIrJywnK2MuYSsnKSc7IH0sXG5cdFxuXHQvLyBDb252ZXJ0IGNvbG9yIG9iamVjdCB0byBTVkcgY29sb3Igc3RyaW5nXG5cdHRoaXMudG9zdmdjb2xvcnN0ciA9IGZ1bmN0aW9uKGMsIG9wdGlvbnMpe1xuXHRcdHJldHVybiAnZmlsbD1cInJnYignK2MucisnLCcrYy5nKycsJytjLmIrJylcIiBzdHJva2U9XCJyZ2IoJytjLnIrJywnK2MuZysnLCcrYy5iKycpXCIgc3Ryb2tlLXdpZHRoPVwiJytvcHRpb25zLnN0cm9rZXdpZHRoKydcIiBvcGFjaXR5PVwiJytjLmEvMjU1LjArJ1wiICc7XG5cdH0sXG5cdFxuXHQvLyBIZWxwZXIgZnVuY3Rpb246IEFwcGVuZGluZyBhbiA8c3ZnPiBlbGVtZW50IHRvIGEgY29udGFpbmVyIGZyb20gYW4gc3Znc3RyaW5nXG5cdHRoaXMuYXBwZW5kU1ZHU3RyaW5nID0gZnVuY3Rpb24oc3Znc3RyLHBhcmVudGlkKXtcblx0XHR2YXIgZGl2O1xuXHRcdGlmKHBhcmVudGlkKXtcblx0XHRcdGRpdiA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKHBhcmVudGlkKTtcblx0XHRcdGlmKCFkaXYpe1xuXHRcdFx0XHRkaXYgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcblx0XHRcdFx0ZGl2LmlkID0gcGFyZW50aWQ7XG5cdFx0XHRcdGRvY3VtZW50LmJvZHkuYXBwZW5kQ2hpbGQoZGl2KTtcblx0XHRcdH1cblx0XHR9ZWxzZXtcblx0XHRcdGRpdiA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuXHRcdFx0ZG9jdW1lbnQuYm9keS5hcHBlbmRDaGlsZChkaXYpO1xuXHRcdH1cblx0XHRkaXYuaW5uZXJIVE1MICs9IHN2Z3N0cjtcblx0fSxcblx0XG5cdC8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vL1xuXHQvL1xuXHQvLyAgQ2FudmFzIGZ1bmN0aW9uc1xuXHQvL1xuXHQvLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy9cblx0XG5cdC8vIEdhdXNzaWFuIGtlcm5lbHMgZm9yIGJsdXJcblx0dGhpcy5na3MgPSBbIFswLjI3OTAxLDAuNDQxOTgsMC4yNzkwMV0sIFswLjEzNTMzNiwwLjIyODU2OSwwLjI3MjE5MiwwLjIyODU2OSwwLjEzNTMzNl0sIFswLjA4Njc3NiwwLjEzNjM5NCwwLjE3ODkwOCwwLjE5NTg0MywwLjE3ODkwOCwwLjEzNjM5NCwwLjA4Njc3Nl0sXG5cdCAgICAgICAgICAgICBbMC4wNjMzMjcsMC4wOTMwOTUsMC4xMjI1ODksMC4xNDQ1OTksMC4xNTI3ODEsMC4xNDQ1OTksMC4xMjI1ODksMC4wOTMwOTUsMC4wNjMzMjddLCBbMC4wNDk2OTIsMC4wNjkzMDQsMC4wODk3NjcsMC4xMDc5ODgsMC4xMjA2NTEsMC4xMjUxOTQsMC4xMjA2NTEsMC4xMDc5ODgsMC4wODk3NjcsMC4wNjkzMDQsMC4wNDk2OTJdIF0sXG5cdFxuXHQvLyBTZWxlY3RpdmUgR2F1c3NpYW4gYmx1ciBmb3IgcHJlcHJvY2Vzc2luZ1xuXHR0aGlzLmJsdXIgPSBmdW5jdGlvbihpbWdkLHJhZGl1cyxkZWx0YSl7XG5cdFx0dmFyIGksaixrLGQsaWR4LHJhY2MsZ2FjYyxiYWNjLGFhY2Msd2FjYztcblx0XHRcblx0XHQvLyBuZXcgSW1hZ2VEYXRhXG5cdFx0dmFyIGltZ2QyID0geyB3aWR0aDppbWdkLndpZHRoLCBoZWlnaHQ6aW1nZC5oZWlnaHQsIGRhdGE6W10gfTtcblx0XHRcblx0XHQvLyByYWRpdXMgYW5kIGRlbHRhIGxpbWl0cywgdGhpcyBrZXJuZWxcblx0XHRyYWRpdXMgPSBNYXRoLmZsb29yKHJhZGl1cyk7IGlmKHJhZGl1czwxKXsgcmV0dXJuIGltZ2Q7IH0gaWYocmFkaXVzPjUpeyByYWRpdXMgPSA1OyB9IGRlbHRhID0gTWF0aC5hYnMoIGRlbHRhICk7IGlmKGRlbHRhPjEwMjQpeyBkZWx0YSA9IDEwMjQ7IH1cblx0XHR2YXIgdGhpc2drID0gX3RoaXMuZ2tzW3JhZGl1cy0xXTtcblx0XHRcblx0XHQvLyBsb29wIHRocm91Z2ggYWxsIHBpeGVscywgaG9yaXpvbnRhbCBibHVyXG5cdFx0Zm9yKCBqPTA7IGogPCBpbWdkLmhlaWdodDsgaisrICl7XG5cdFx0XHRmb3IoIGk9MDsgaSA8IGltZ2Qud2lkdGg7IGkrKyApe1xuXG5cdFx0XHRcdHJhY2MgPSAwOyBnYWNjID0gMDsgYmFjYyA9IDA7IGFhY2MgPSAwOyB3YWNjID0gMDtcblx0XHRcdFx0Ly8gZ2F1c3Mga2VybmVsIGxvb3Bcblx0XHRcdFx0Zm9yKCBrID0gLXJhZGl1czsgayA8IHJhZGl1cysxOyBrKyspe1xuXHRcdFx0XHRcdC8vIGFkZCB3ZWlnaHRlZCBjb2xvciB2YWx1ZXNcblx0XHRcdFx0XHRpZiggKGkrayA+IDApICYmIChpK2sgPCBpbWdkLndpZHRoKSApe1xuXHRcdFx0XHRcdFx0aWR4ID0gKGoqaW1nZC53aWR0aCtpK2spKjQ7XG5cdFx0XHRcdFx0XHRyYWNjICs9IGltZ2QuZGF0YVtpZHggIF0gKiB0aGlzZ2tbaytyYWRpdXNdO1xuXHRcdFx0XHRcdFx0Z2FjYyArPSBpbWdkLmRhdGFbaWR4KzFdICogdGhpc2drW2srcmFkaXVzXTtcblx0XHRcdFx0XHRcdGJhY2MgKz0gaW1nZC5kYXRhW2lkeCsyXSAqIHRoaXNna1trK3JhZGl1c107XG5cdFx0XHRcdFx0XHRhYWNjICs9IGltZ2QuZGF0YVtpZHgrM10gKiB0aGlzZ2tbaytyYWRpdXNdO1xuXHRcdFx0XHRcdFx0d2FjYyArPSB0aGlzZ2tbaytyYWRpdXNdO1xuXHRcdFx0XHRcdH1cblx0XHRcdFx0fVxuXHRcdFx0XHQvLyBUaGUgbmV3IHBpeGVsXG5cdFx0XHRcdGlkeCA9IChqKmltZ2Qud2lkdGgraSkqNDtcblx0XHRcdFx0aW1nZDIuZGF0YVtpZHggIF0gPSBNYXRoLmZsb29yKHJhY2MgLyB3YWNjKTtcblx0XHRcdFx0aW1nZDIuZGF0YVtpZHgrMV0gPSBNYXRoLmZsb29yKGdhY2MgLyB3YWNjKTtcblx0XHRcdFx0aW1nZDIuZGF0YVtpZHgrMl0gPSBNYXRoLmZsb29yKGJhY2MgLyB3YWNjKTtcblx0XHRcdFx0aW1nZDIuZGF0YVtpZHgrM10gPSBNYXRoLmZsb29yKGFhY2MgLyB3YWNjKTtcblx0XHRcdFx0XG5cdFx0XHR9Ly8gRW5kIG9mIHdpZHRoIGxvb3Bcblx0XHR9Ly8gRW5kIG9mIGhvcml6b250YWwgYmx1clxuXHRcdFxuXHRcdC8vIGNvcHlpbmcgdGhlIGhhbGYgYmx1cnJlZCBpbWdkMlxuXHRcdHZhciBoaW1nZCA9IG5ldyBVaW50OENsYW1wZWRBcnJheShpbWdkMi5kYXRhKTtcblx0XHRcblx0XHQvLyBsb29wIHRocm91Z2ggYWxsIHBpeGVscywgdmVydGljYWwgYmx1clxuXHRcdGZvciggaj0wOyBqIDwgaW1nZC5oZWlnaHQ7IGorKyApe1xuXHRcdFx0Zm9yKCBpPTA7IGkgPCBpbWdkLndpZHRoOyBpKysgKXtcblxuXHRcdFx0XHRyYWNjID0gMDsgZ2FjYyA9IDA7IGJhY2MgPSAwOyBhYWNjID0gMDsgd2FjYyA9IDA7XG5cdFx0XHRcdC8vIGdhdXNzIGtlcm5lbCBsb29wXG5cdFx0XHRcdGZvciggayA9IC1yYWRpdXM7IGsgPCByYWRpdXMrMTsgaysrKXtcblx0XHRcdFx0XHQvLyBhZGQgd2VpZ2h0ZWQgY29sb3IgdmFsdWVzXG5cdFx0XHRcdFx0aWYoIChqK2sgPiAwKSAmJiAoaitrIDwgaW1nZC5oZWlnaHQpICl7XG5cdFx0XHRcdFx0XHRpZHggPSAoKGoraykqaW1nZC53aWR0aCtpKSo0O1xuXHRcdFx0XHRcdFx0cmFjYyArPSBoaW1nZFtpZHggIF0gKiB0aGlzZ2tbaytyYWRpdXNdO1xuXHRcdFx0XHRcdFx0Z2FjYyArPSBoaW1nZFtpZHgrMV0gKiB0aGlzZ2tbaytyYWRpdXNdO1xuXHRcdFx0XHRcdFx0YmFjYyArPSBoaW1nZFtpZHgrMl0gKiB0aGlzZ2tbaytyYWRpdXNdO1xuXHRcdFx0XHRcdFx0YWFjYyArPSBoaW1nZFtpZHgrM10gKiB0aGlzZ2tbaytyYWRpdXNdO1xuXHRcdFx0XHRcdFx0d2FjYyArPSB0aGlzZ2tbaytyYWRpdXNdO1xuXHRcdFx0XHRcdH1cblx0XHRcdFx0fVxuXHRcdFx0XHQvLyBUaGUgbmV3IHBpeGVsXG5cdFx0XHRcdGlkeCA9IChqKmltZ2Qud2lkdGgraSkqNDtcblx0XHRcdFx0aW1nZDIuZGF0YVtpZHggIF0gPSBNYXRoLmZsb29yKHJhY2MgLyB3YWNjKTtcblx0XHRcdFx0aW1nZDIuZGF0YVtpZHgrMV0gPSBNYXRoLmZsb29yKGdhY2MgLyB3YWNjKTtcblx0XHRcdFx0aW1nZDIuZGF0YVtpZHgrMl0gPSBNYXRoLmZsb29yKGJhY2MgLyB3YWNjKTtcblx0XHRcdFx0aW1nZDIuZGF0YVtpZHgrM10gPSBNYXRoLmZsb29yKGFhY2MgLyB3YWNjKTtcblx0XHRcdFx0XG5cdFx0XHR9Ly8gRW5kIG9mIHdpZHRoIGxvb3Bcblx0XHR9Ly8gRW5kIG9mIHZlcnRpY2FsIGJsdXJcblx0XHRcblx0XHQvLyBTZWxlY3RpdmUgYmx1cjogbG9vcCB0aHJvdWdoIGFsbCBwaXhlbHNcblx0XHRmb3IoIGo9MDsgaiA8IGltZ2QuaGVpZ2h0OyBqKysgKXtcblx0XHRcdGZvciggaT0wOyBpIDwgaW1nZC53aWR0aDsgaSsrICl7XG5cdFx0XHRcdFxuXHRcdFx0XHRpZHggPSAoaippbWdkLndpZHRoK2kpKjQ7XG5cdFx0XHRcdC8vIGQgaXMgdGhlIGRpZmZlcmVuY2UgYmV0d2VlbiB0aGUgYmx1cnJlZCBhbmQgdGhlIG9yaWdpbmFsIHBpeGVsXG5cdFx0XHRcdGQgPSBNYXRoLmFicyhpbWdkMi5kYXRhW2lkeCAgXSAtIGltZ2QuZGF0YVtpZHggIF0pICsgTWF0aC5hYnMoaW1nZDIuZGF0YVtpZHgrMV0gLSBpbWdkLmRhdGFbaWR4KzFdKSArXG5cdFx0XHRcdFx0TWF0aC5hYnMoaW1nZDIuZGF0YVtpZHgrMl0gLSBpbWdkLmRhdGFbaWR4KzJdKSArIE1hdGguYWJzKGltZ2QyLmRhdGFbaWR4KzNdIC0gaW1nZC5kYXRhW2lkeCszXSk7XG5cdFx0XHRcdC8vIHNlbGVjdGl2ZSBibHVyOiBpZiBkPmRlbHRhLCBwdXQgdGhlIG9yaWdpbmFsIHBpeGVsIGJhY2tcblx0XHRcdFx0aWYoZD5kZWx0YSl7XG5cdFx0XHRcdFx0aW1nZDIuZGF0YVtpZHggIF0gPSBpbWdkLmRhdGFbaWR4ICBdO1xuXHRcdFx0XHRcdGltZ2QyLmRhdGFbaWR4KzFdID0gaW1nZC5kYXRhW2lkeCsxXTtcblx0XHRcdFx0XHRpbWdkMi5kYXRhW2lkeCsyXSA9IGltZ2QuZGF0YVtpZHgrMl07XG5cdFx0XHRcdFx0aW1nZDIuZGF0YVtpZHgrM10gPSBpbWdkLmRhdGFbaWR4KzNdO1xuXHRcdFx0XHR9XG5cdFx0XHR9XG5cdFx0fS8vIEVuZCBvZiBTZWxlY3RpdmUgYmx1clxuXHRcdFxuXHRcdHJldHVybiBpbWdkMjtcblx0XHRcblx0fSwvLyBFbmQgb2YgYmx1cigpXG5cdFxuXHQvLyBIZWxwZXIgZnVuY3Rpb246IGxvYWRpbmcgYW4gaW1hZ2UgZnJvbSBhIFVSTCwgdGhlbiBleGVjdXRpbmcgY2FsbGJhY2sgd2l0aCBjYW52YXMgYXMgYXJndW1lbnRcblx0dGhpcy5sb2FkSW1hZ2UgPSBmdW5jdGlvbih1cmwsY2FsbGJhY2ssb3B0aW9ucyl7XG5cdFx0dmFyIGltZyA9IG5ldyBJbWFnZSgpO1xuXHRcdGlmKG9wdGlvbnMgJiYgb3B0aW9ucy5jb3JzZW5hYmxlZCl7IGltZy5jcm9zc09yaWdpbiA9ICdBbm9ueW1vdXMnOyB9XG5cdFx0aW1nLm9ubG9hZCA9IGZ1bmN0aW9uKCl7XG5cdFx0XHR2YXIgY2FudmFzID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnY2FudmFzJyk7XG5cdFx0XHRjYW52YXMud2lkdGggPSBpbWcud2lkdGg7XG5cdFx0XHRjYW52YXMuaGVpZ2h0ID0gaW1nLmhlaWdodDtcblx0XHRcdHZhciBjb250ZXh0ID0gY2FudmFzLmdldENvbnRleHQoJzJkJyk7XG5cdFx0XHRjb250ZXh0LmRyYXdJbWFnZShpbWcsMCwwKTtcblx0XHRcdGNhbGxiYWNrKGNhbnZhcyk7XG5cdFx0fTtcblx0XHRpbWcuc3JjID0gdXJsO1xuXHR9LFxuXHRcblx0Ly8gSGVscGVyIGZ1bmN0aW9uOiBnZXR0aW5nIEltYWdlRGF0YSBmcm9tIGEgY2FudmFzXG5cdHRoaXMuZ2V0SW1nZGF0YSA9IGZ1bmN0aW9uKGNhbnZhcyl7XG5cdFx0dmFyIGNvbnRleHQgPSBjYW52YXMuZ2V0Q29udGV4dCgnMmQnKTtcblx0XHRyZXR1cm4gY29udGV4dC5nZXRJbWFnZURhdGEoMCwwLGNhbnZhcy53aWR0aCxjYW52YXMuaGVpZ2h0KTtcblx0fSxcblx0XG5cdC8vIFNwZWNpYWwgcGFsZXR0ZSB0byB1c2Ugd2l0aCBkcmF3bGF5ZXJzKClcblx0dGhpcy5zcGVjcGFsZXR0ZSA9IFtcblx0XHR7cjowLGc6MCxiOjAsYToyNTV9LCB7cjoxMjgsZzoxMjgsYjoxMjgsYToyNTV9LCB7cjowLGc6MCxiOjEyOCxhOjI1NX0sIHtyOjY0LGc6NjQsYjoxMjgsYToyNTV9LFxuXHRcdHtyOjE5MixnOjE5MixiOjE5MixhOjI1NX0sIHtyOjI1NSxnOjI1NSxiOjI1NSxhOjI1NX0sIHtyOjEyOCxnOjEyOCxiOjE5MixhOjI1NX0sIHtyOjAsZzowLGI6MTkyLGE6MjU1fSxcblx0XHR7cjoxMjgsZzowLGI6MCxhOjI1NX0sIHtyOjEyOCxnOjY0LGI6NjQsYToyNTV9LCB7cjoxMjgsZzowLGI6MTI4LGE6MjU1fSwge3I6MTY4LGc6MTY4LGI6MTY4LGE6MjU1fSxcblx0XHR7cjoxOTIsZzoxMjgsYjoxMjgsYToyNTV9LCB7cjoxOTIsZzowLGI6MCxhOjI1NX0sIHtyOjI1NSxnOjI1NSxiOjI1NSxhOjI1NX0sIHtyOjAsZzoxMjgsYjowLGE6MjU1fVxuXHRdLFxuXHRcblx0Ly8gSGVscGVyIGZ1bmN0aW9uOiBEcmF3aW5nIGFsbCBlZGdlIG5vZGUgbGF5ZXJzIGludG8gYSBjb250YWluZXJcblx0dGhpcy5kcmF3TGF5ZXJzID0gZnVuY3Rpb24obGF5ZXJzLHBhbGV0dGUsc2NhbGUscGFyZW50aWQpe1xuXHRcdHNjYWxlID0gc2NhbGV8fDE7XG5cdFx0dmFyIHcsaCxpLGosaztcblx0XHRcblx0XHQvLyBQcmVwYXJpbmcgY29udGFpbmVyXG5cdFx0dmFyIGRpdjtcblx0XHRpZihwYXJlbnRpZCl7XG5cdFx0XHRkaXYgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZChwYXJlbnRpZCk7XG5cdFx0XHRpZighZGl2KXtcblx0XHRcdFx0ZGl2ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG5cdFx0XHRcdGRpdi5pZCA9IHBhcmVudGlkO1xuXHRcdFx0XHRkb2N1bWVudC5ib2R5LmFwcGVuZENoaWxkKGRpdik7XG5cdFx0XHR9XG5cdFx0fWVsc2V7XG5cdFx0XHRkaXYgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcblx0XHRcdGRvY3VtZW50LmJvZHkuYXBwZW5kQ2hpbGQoZGl2KTtcblx0XHR9XG5cdFx0XG5cdFx0Ly8gTGF5ZXJzIGxvb3Bcblx0XHRmb3IgKGsgaW4gbGF5ZXJzKSB7XG5cdFx0XHRpZighbGF5ZXJzLmhhc093blByb3BlcnR5KGspKXsgY29udGludWU7IH1cblx0XHRcdFxuXHRcdFx0Ly8gd2lkdGgsIGhlaWdodFxuXHRcdFx0dz1sYXllcnNba11bMF0ubGVuZ3RoOyBoPWxheWVyc1trXS5sZW5ndGg7XG5cdFx0XHRcblx0XHRcdC8vIENyZWF0aW5nIG5ldyBjYW52YXMgZm9yIGV2ZXJ5IGxheWVyXG5cdFx0XHR2YXIgY2FudmFzID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnY2FudmFzJyk7IGNhbnZhcy53aWR0aD13KnNjYWxlOyBjYW52YXMuaGVpZ2h0PWgqc2NhbGU7XG5cdFx0XHR2YXIgY29udGV4dCA9IGNhbnZhcy5nZXRDb250ZXh0KCcyZCcpO1xuXHRcdFx0XG5cdFx0XHQvLyBEcmF3aW5nXG5cdFx0XHRmb3Ioaj0wOyBqPGg7IGorKyl7XG5cdFx0XHRcdGZvcihpPTA7IGk8dzsgaSsrKXtcblx0XHRcdFx0XHRjb250ZXh0LmZpbGxTdHlsZSA9IF90aGlzLnRvcmdiYXN0cihwYWxldHRlWyBsYXllcnNba11bal1baV0lcGFsZXR0ZS5sZW5ndGggXSk7XG5cdFx0XHRcdFx0Y29udGV4dC5maWxsUmVjdChpKnNjYWxlLGoqc2NhbGUsc2NhbGUsc2NhbGUpO1xuXHRcdFx0XHR9XG5cdFx0XHR9XG5cdFx0XHRcblx0XHRcdC8vIEFwcGVuZGluZyBjYW52YXMgdG8gY29udGFpbmVyXG5cdFx0XHRkaXYuYXBwZW5kQ2hpbGQoY2FudmFzKTtcblx0XHR9Ly8gRW5kIG9mIExheWVycyBsb29wXG5cdH0vLyBFbmQgb2YgZHJhd2xheWVyc1xuXHRcblx0Oy8vIEVuZCBvZiBmdW5jdGlvbiBsaXN0XG5cdFxufS8vIEVuZCBvZiBJbWFnZVRyYWNlciBvYmplY3RcblxuLy8gZXhwb3J0IGFzIEFNRCBtb2R1bGUgLyBOb2RlIG1vZHVsZSAvIGJyb3dzZXIgb3Igd29ya2VyIHZhcmlhYmxlXG5pZih0eXBlb2YgZGVmaW5lID09PSAnZnVuY3Rpb24nICYmIGRlZmluZS5hbWQpe1xuXHRkZWZpbmUoZnVuY3Rpb24oKSB7IHJldHVybiBuZXcgSW1hZ2VUcmFjZXIoKTsgfSk7XG59ZWxzZSBpZih0eXBlb2YgbW9kdWxlICE9PSAndW5kZWZpbmVkJyl7XG5cdG1vZHVsZS5leHBvcnRzID0gbmV3IEltYWdlVHJhY2VyKCk7XG59ZWxzZSBpZih0eXBlb2Ygc2VsZiAhPT0gJ3VuZGVmaW5lZCcpe1xuXHRzZWxmLkltYWdlVHJhY2VyID0gbmV3IEltYWdlVHJhY2VyKCk7XG59ZWxzZSB3aW5kb3cuSW1hZ2VUcmFjZXIgPSBuZXcgSW1hZ2VUcmFjZXIoKTtcblxufSkoKTsiLCBudWxsLCBudWxsLCBudWxsLCBudWxsLCBudWxsLCBudWxsLCBudWxsLCBudWxsLCBudWxsLCBudWxsLCBudWxsLCAiaW1wb3J0IEltYWdlVHJhY2VyIGZyb20gXCJpbWFnZXRyYWNlcmpzXCI7XG5pbXBvcnQgeyBnZXRTVkcsIGltYWdlRGF0YVRvQml0bWFwLCB0cmFjZUJpdG1hcCB9IGZyb20gXCJAY2FkaXQtYXBwL3BvdHJhY2UtdHNcIjtcblxudHlwZSBJbWFnZVRyYWNlck9wdGlvbnMgPSB7XG4gIGx0cmVzOiBudW1iZXI7XG4gIHF0cmVzOiBudW1iZXI7XG4gIHBhdGhvbWl0OiBudW1iZXI7XG4gIG51bWJlcm9mY29sb3JzOiBudW1iZXI7XG4gIGNvbG9ycXVhbnRjeWNsZXM6IG51bWJlcjtcbiAgc2NhbGU6IG51bWJlcjtcbiAgc3Ryb2tld2lkdGg6IG51bWJlcjtcbiAgYmx1cnJhZGl1czogbnVtYmVyO1xuICBibHVyZGVsdGE6IG51bWJlcjtcbiAgY29sb3JzYW1wbGluZzogbnVtYmVyO1xuICBwYWw/OiBBcnJheTx7IHI6IG51bWJlcjsgZzogbnVtYmVyOyBiOiBudW1iZXI7IGE6IG51bWJlciB9Pjtcbn07XG5cbnR5cGUgUGx1Z2luTWVzc2FnZSA9XG4gIHwge1xuICAgICAgdHlwZTogXCJzZWxlY3RlZC1pbWFnZVwiO1xuICAgICAgbmFtZTogc3RyaW5nO1xuICAgICAgYnl0ZXM6IFVpbnQ4QXJyYXk7XG4gICAgICB3aWR0aDogbnVtYmVyO1xuICAgICAgaGVpZ2h0OiBudW1iZXI7XG4gICAgfVxuICB8IHtcbiAgICAgIHR5cGU6IFwic2VsZWN0aW9uLWVycm9yXCI7XG4gICAgICBtZXNzYWdlOiBzdHJpbmc7XG4gICAgfVxuICB8IHtcbiAgICAgIHR5cGU6IFwic2VsZWN0aW9uLWNoYW5nZWRcIjtcbiAgICAgIG5hbWU6IHN0cmluZztcbiAgICAgIGNvdW50OiBudW1iZXI7XG4gICAgfTtcblxuZnVuY3Rpb24gcmVxdWlyZUVsZW1lbnQ8VCBleHRlbmRzIEVsZW1lbnQ+KHNlbGVjdG9yOiBzdHJpbmcpOiBUIHtcbiAgY29uc3QgZWxlbWVudCA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3I8VD4oc2VsZWN0b3IpO1xuICBpZiAoIWVsZW1lbnQpIHtcbiAgICB0aHJvdyBuZXcgRXJyb3IoYE1pc3NpbmcgcmVxdWlyZWQgVUkgZWxlbWVudDogJHtzZWxlY3Rvcn1gKTtcbiAgfVxuXG4gIHJldHVybiBlbGVtZW50O1xufVxuXG5jb25zdCBzZWxlY3Rpb25OYW1lID0gcmVxdWlyZUVsZW1lbnQ8SFRNTEVsZW1lbnQ+KFwiI3NlbGVjdGlvbi1uYW1lXCIpO1xuY29uc3Qgc3RhdHVzVGV4dCA9IHJlcXVpcmVFbGVtZW50PEhUTUxFbGVtZW50PihcIiNzdGF0dXNcIik7XG5jb25zdCBsb2FkQnV0dG9uID0gcmVxdWlyZUVsZW1lbnQ8SFRNTEJ1dHRvbkVsZW1lbnQ+KFwiI2xvYWQtYnV0dG9uXCIpO1xuY29uc3Qgc291cmNlQ2FudmFzID0gcmVxdWlyZUVsZW1lbnQ8SFRNTENhbnZhc0VsZW1lbnQ+KFwiI3NvdXJjZS1jYW52YXNcIik7XG5jb25zdCBwcmV2aWV3V3JhcCA9IHJlcXVpcmVFbGVtZW50PEhUTUxFbGVtZW50PihcIiNwcmV2aWV3LXdyYXBcIik7XG5jb25zdCBzdmdQcmV2aWV3ID0gcmVxdWlyZUVsZW1lbnQ8SFRNTERpdkVsZW1lbnQ+KFwiI3N2Zy1wcmV2aWV3XCIpO1xuY29uc3QgcmVzZXRCdXR0b24gPSByZXF1aXJlRWxlbWVudDxIVE1MQnV0dG9uRWxlbWVudD4oXCIjcmVzZXQtYnV0dG9uXCIpO1xuY29uc3QgdHJhY2VCdXR0b24gPSByZXF1aXJlRWxlbWVudDxIVE1MQnV0dG9uRWxlbWVudD4oXCIjdHJhY2UtYnV0dG9uXCIpO1xuY29uc3QgaW5zZXJ0QnV0dG9uID0gcmVxdWlyZUVsZW1lbnQ8SFRNTEJ1dHRvbkVsZW1lbnQ+KFwiI2luc2VydC1idXR0b25cIik7XG5jb25zdCBzaG93UGF0aElucHV0ID0gcmVxdWlyZUVsZW1lbnQ8SFRNTElucHV0RWxlbWVudD4oXCIjc2hvdy1wYXRoXCIpO1xuY29uc3Qgc2hvd1BvaW50c0lucHV0ID0gcmVxdWlyZUVsZW1lbnQ8SFRNTElucHV0RWxlbWVudD4oXCIjc2hvdy1wb2ludHNcIik7XG5jb25zdCBmYWRlSW1hZ2VJbnB1dCA9IHJlcXVpcmVFbGVtZW50PEhUTUxJbnB1dEVsZW1lbnQ+KFwiI2ZhZGUtaW1hZ2VcIik7XG5jb25zdCBpbnZlcnRJbWFnZUlucHV0ID0gcmVxdWlyZUVsZW1lbnQ8SFRNTElucHV0RWxlbWVudD4oXCIjaW52ZXJ0LWltYWdlXCIpO1xuY29uc3QgYmx1cklucHV0ID0gcmVxdWlyZUVsZW1lbnQ8SFRNTElucHV0RWxlbWVudD4oXCIjYmx1clwiKTtcbmNvbnN0IGNsZWFudXBJbnB1dCA9IHJlcXVpcmVFbGVtZW50PEhUTUxJbnB1dEVsZW1lbnQ+KFwiI2NsZWFudXBcIik7XG5jb25zdCB0aHJlc2hvbGRJbnB1dCA9IHJlcXVpcmVFbGVtZW50PEhUTUxJbnB1dEVsZW1lbnQ+KFwiI3RocmVzaG9sZFwiKTtcbmNvbnN0IGlnbm9yZUlucHV0ID0gcmVxdWlyZUVsZW1lbnQ8SFRNTElucHV0RWxlbWVudD4oXCIjaWdub3JlXCIpO1xuY29uc3Qgc21vb3RobmVzc0lucHV0ID0gcmVxdWlyZUVsZW1lbnQ8SFRNTElucHV0RWxlbWVudD4oXCIjc21vb3RobmVzc1wiKTtcbmNvbnN0IGN1cnZlSW5wdXQgPSByZXF1aXJlRWxlbWVudDxIVE1MSW5wdXRFbGVtZW50PihcIiNjdXJ2ZVwiKTtcbmNvbnN0IG1vbm9jaHJvbWVJbnB1dCA9IHJlcXVpcmVFbGVtZW50PEhUTUxJbnB1dEVsZW1lbnQ+KFwiI21vbm9jaHJvbWVcIik7XG5jb25zdCBzcGxpdEdyaWRJbnB1dCA9IHJlcXVpcmVFbGVtZW50PEhUTUxJbnB1dEVsZW1lbnQ+KFwiI3NwbGl0LWdyaWRcIik7XG5jb25zdCBncmlkQ29sc0lucHV0ID0gcmVxdWlyZUVsZW1lbnQ8SFRNTElucHV0RWxlbWVudD4oXCIjZ3JpZC1jb2xzXCIpO1xuY29uc3QgZ3JpZFJvd3NJbnB1dCA9IHJlcXVpcmVFbGVtZW50PEhUTUxJbnB1dEVsZW1lbnQ+KFwiI2dyaWQtcm93c1wiKTtcblxubGV0IGxvYWRlZExheWVyTmFtZSA9IFwiVHJhY2VkIGljb25cIjtcbmxldCBjdXJyZW50U3ZnID0gXCJcIjtcbmxldCBoYXNJbWFnZSA9IGZhbHNlO1xubGV0IHNvdXJjZUJpdG1hcDogSW1hZ2VCaXRtYXAgfCBudWxsID0gbnVsbDtcbmxldCBzZWxlY3RlZExheWVyV2lkdGggPSAwO1xubGV0IHNlbGVjdGVkTGF5ZXJIZWlnaHQgPSAwO1xuXG5jb25zdCBjc3MgPSBgXG4gIDpyb290IHtcbiAgICBjb2xvci1zY2hlbWU6IGxpZ2h0IGRhcms7XG4gICAgZm9udC1mYW1pbHk6IEludGVyLCB1aS1zYW5zLXNlcmlmLCBzeXN0ZW0tdWksIC1hcHBsZS1zeXN0ZW0sIEJsaW5rTWFjU3lzdGVtRm9udCwgXCJTZWdvZSBVSVwiLCBzYW5zLXNlcmlmO1xuICAgIGJhY2tncm91bmQ6IHZhcigtLWZpZ21hLWNvbG9yLWJnKTtcbiAgICBjb2xvcjogdmFyKC0tZmlnbWEtY29sb3ItdGV4dCk7XG4gIH1cblxuICAqIHsgYm94LXNpemluZzogYm9yZGVyLWJveDsgfVxuICBib2R5IHsgbWFyZ2luOiAwOyB9XG5cbiAgLnNoZWxsIHtcbiAgICBkaXNwbGF5OiBncmlkO1xuICAgIGdyaWQtdGVtcGxhdGUtY29sdW1uczogMjcycHggbWlubWF4KDAsIDFmcik7XG4gICAgZ3JpZC10ZW1wbGF0ZS1yb3dzOiBhdXRvIGF1dG8gMWZyIGF1dG87XG4gICAgZ3JpZC10ZW1wbGF0ZS1hcmVhczpcbiAgICAgIFwiaGVhZGVyIHByZXZpZXdcIlxuICAgICAgXCJzZWxlY3Rpb24gcHJldmlld1wiXG4gICAgICBcImNvbnRyb2xzIHByZXZpZXdcIlxuICAgICAgXCJjb250cm9scyBmb290ZXJcIjtcbiAgICBnYXA6IDE2cHg7XG4gICAgbWluLWhlaWdodDogMTAwdmg7XG4gICAgcGFkZGluZzogMThweDtcbiAgfVxuXG4gIGhlYWRlciB7IGdyaWQtYXJlYTogaGVhZGVyOyB9XG4gIC5zZWxlY3Rpb24tcGFuZWwgeyBncmlkLWFyZWE6IHNlbGVjdGlvbjsgfVxuICAuY29udHJvbHMgeyBncmlkLWFyZWE6IGNvbnRyb2xzOyB9XG4gIC5wcmV2aWV3LXdyYXAgeyBncmlkLWFyZWE6IHByZXZpZXc7IH1cbiAgZm9vdGVyIHsgZ3JpZC1hcmVhOiBmb290ZXI7IH1cblxuICBoZWFkZXIgaDEge1xuICAgIG1hcmdpbjogMCAwIDZweDtcbiAgICBmb250LXNpemU6IDE4cHg7XG4gICAgbGluZS1oZWlnaHQ6IDI0cHg7XG4gICAgbGV0dGVyLXNwYWNpbmc6IDA7XG4gIH1cblxuICBoZWFkZXIgcCxcbiAgI3N0YXR1cyB7XG4gICAgbWFyZ2luOiAwO1xuICAgIGNvbG9yOiB2YXIoLS1maWdtYS1jb2xvci10ZXh0LXNlY29uZGFyeSk7XG4gICAgZm9udC1zaXplOiAxMnB4O1xuICAgIGxpbmUtaGVpZ2h0OiAxOHB4O1xuICB9XG5cbiAgLnNlbGVjdGlvbi1wYW5lbCB7XG4gICAgZGlzcGxheTogZ3JpZDtcbiAgICBnYXA6IDhweDtcbiAgICBwYWRkaW5nOiAxMnB4O1xuICAgIGJvcmRlcjogMXB4IHNvbGlkIHZhcigtLWZpZ21hLWNvbG9yLWJvcmRlcik7XG4gICAgYm9yZGVyLXJhZGl1czogOHB4O1xuICAgIGJhY2tncm91bmQ6IHZhcigtLWZpZ21hLWNvbG9yLWJnLXNlY29uZGFyeSk7XG4gIH1cblxuICAuc2VsZWN0aW9uLXBhbmVsIHN0cm9uZyB7XG4gICAgbWluLXdpZHRoOiAwO1xuICAgIG92ZXJmbG93OiBoaWRkZW47XG4gICAgdGV4dC1vdmVyZmxvdzogZWxsaXBzaXM7XG4gICAgd2hpdGUtc3BhY2U6IG5vd3JhcDtcbiAgICBmb250LXNpemU6IDEzcHg7XG4gICAgbGluZS1oZWlnaHQ6IDE4cHg7XG4gIH1cblxuICAucHJldmlldy13cmFwIHtcbiAgICBib3JkZXI6IDFweCBzb2xpZCB2YXIoLS1maWdtYS1jb2xvci1ib3JkZXIpO1xuICAgIGJvcmRlci1yYWRpdXM6IDhweDtcbiAgICBvdmVyZmxvdzogaGlkZGVuO1xuICAgIGFsaWduLXNlbGY6IHN0cmV0Y2g7XG4gIH1cblxuICAucHJldmlldy1oZWFkZXIge1xuICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgICBqdXN0aWZ5LWNvbnRlbnQ6IHNwYWNlLWJldHdlZW47XG4gICAgcGFkZGluZzogOHB4IDEwcHg7XG4gICAgYm9yZGVyLWJvdHRvbTogMXB4IHNvbGlkIHZhcigtLWZpZ21hLWNvbG9yLWJvcmRlcik7XG4gIH1cblxuICAubGFiZWwge1xuICAgIGNvbG9yOiB2YXIoLS1maWdtYS1jb2xvci10ZXh0LXNlY29uZGFyeSk7XG4gICAgZm9udC1zaXplOiAxMXB4O1xuICAgIGJhY2tncm91bmQ6IHZhcigtLWZpZ21hLWNvbG9yLWJnKTtcbiAgICB3aWR0aDogZml0LWNvbnRlbnQ7XG4gICAgcGFkZGluZzogMnB4IDVweDtcbiAgICBib3JkZXItcmFkaXVzOiA0cHg7XG4gIH1cblxuICAub3ZlcmxheS1wcmV2aWV3IHtcbiAgICBwb3NpdGlvbjogcmVsYXRpdmU7XG4gICAgZGlzcGxheTogZ3JpZDtcbiAgICBwbGFjZS1pdGVtczogY2VudGVyO1xuICAgIG1pbi1oZWlnaHQ6IDQyMHB4O1xuICAgIHBhZGRpbmc6IDEycHg7XG4gICAgYmFja2dyb3VuZDpcbiAgICAgIGxpbmVhci1ncmFkaWVudCg0NWRlZywgdmFyKC0tZmlnbWEtY29sb3ItYmctc2Vjb25kYXJ5KSAyNSUsIHRyYW5zcGFyZW50IDI1JSksXG4gICAgICBsaW5lYXItZ3JhZGllbnQoLTQ1ZGVnLCB2YXIoLS1maWdtYS1jb2xvci1iZy1zZWNvbmRhcnkpIDI1JSwgdHJhbnNwYXJlbnQgMjUlKSxcbiAgICAgIGxpbmVhci1ncmFkaWVudCg0NWRlZywgdHJhbnNwYXJlbnQgNzUlLCB2YXIoLS1maWdtYS1jb2xvci1iZy1zZWNvbmRhcnkpIDc1JSksXG4gICAgICBsaW5lYXItZ3JhZGllbnQoLTQ1ZGVnLCB0cmFuc3BhcmVudCA3NSUsIHZhcigtLWZpZ21hLWNvbG9yLWJnLXNlY29uZGFyeSkgNzUlKTtcbiAgICBiYWNrZ3JvdW5kLXNpemU6IDE2cHggMTZweDtcbiAgICBiYWNrZ3JvdW5kLXBvc2l0aW9uOiAwIDAsIDAgOHB4LCA4cHggLThweCwgLThweCAwO1xuICB9XG5cbiAgY2FudmFzIHtcbiAgICBkaXNwbGF5OiBibG9jaztcbiAgICB3aWR0aDogMTAwJTtcbiAgICBoZWlnaHQ6IDQyMHB4O1xuICAgIG9iamVjdC1maXQ6IGNvbnRhaW47XG4gIH1cblxuICAuc3ZnLXByZXZpZXcge1xuICAgIHBvc2l0aW9uOiBhYnNvbHV0ZTtcbiAgICBpbnNldDogMTJweDtcbiAgICBkaXNwbGF5OiBncmlkO1xuICAgIHBsYWNlLWl0ZW1zOiBjZW50ZXI7XG4gICAgcG9pbnRlci1ldmVudHM6IG5vbmU7XG4gIH1cblxuICAuc3ZnLXByZXZpZXcgc3ZnIHtcbiAgICBkaXNwbGF5OiBibG9jaztcbiAgICB3aWR0aDogMTAwJTtcbiAgICBoZWlnaHQ6IDQyMHB4O1xuICAgIG92ZXJmbG93OiB2aXNpYmxlO1xuICB9XG5cbiAgLnN2Zy1wcmV2aWV3IHBhdGgge1xuICAgIGZpbGw6IG5vbmUgIWltcG9ydGFudDtcbiAgICBzdHJva2U6ICNmZjFmMWYgIWltcG9ydGFudDtcbiAgICBzdHJva2Utd2lkdGg6IDEuNiAhaW1wb3J0YW50O1xuICAgIHZlY3Rvci1lZmZlY3Q6IG5vbi1zY2FsaW5nLXN0cm9rZTtcbiAgfVxuXG4gIC50cmFjZS1wb2ludCB7XG4gICAgZmlsbDogIzMxNWNmZjtcbiAgICBzdHJva2U6ICNmZmZmZmY7XG4gICAgc3Ryb2tlLXdpZHRoOiAwLjg7XG4gICAgdmVjdG9yLWVmZmVjdDogbm9uLXNjYWxpbmctc3Ryb2tlO1xuICB9XG5cbiAgLmNvbnRyb2xzIHtcbiAgICBkaXNwbGF5OiBncmlkO1xuICAgIGdhcDogMTJweDtcbiAgfVxuXG4gIC5jb250cm9scyBsYWJlbCB7XG4gICAgZGlzcGxheTogZ3JpZDtcbiAgICBnYXA6IDZweDtcbiAgICBjb2xvcjogdmFyKC0tZmlnbWEtY29sb3ItdGV4dC1zZWNvbmRhcnkpO1xuICAgIGZvbnQtc2l6ZTogMTJweDtcbiAgfVxuXG4gIGlucHV0W3R5cGU9XCJyYW5nZVwiXSB7XG4gICAgd2lkdGg6IDEwMCU7XG4gICAgYWNjZW50LWNvbG9yOiB2YXIoLS1maWdtYS1jb2xvci1iZy1icmFuZCk7XG4gIH1cblxuICBpbnB1dFt0eXBlPVwibnVtYmVyXCJdIHtcbiAgICB3aWR0aDogMTAwJTtcbiAgICBoZWlnaHQ6IDMwcHg7XG4gICAgYm9yZGVyOiAxcHggc29saWQgdmFyKC0tZmlnbWEtY29sb3ItYm9yZGVyKTtcbiAgICBib3JkZXItcmFkaXVzOiA2cHg7XG4gICAgY29sb3I6IHZhcigtLWZpZ21hLWNvbG9yLXRleHQpO1xuICAgIGJhY2tncm91bmQ6IHZhcigtLWZpZ21hLWNvbG9yLWJnKTtcbiAgICBwYWRkaW5nOiAwIDhweDtcbiAgICBmb250OiBpbmhlcml0O1xuICAgIGZvbnQtc2l6ZTogMTJweDtcbiAgfVxuXG4gIC5ncmlkLWNvbnRyb2xzIHtcbiAgICBkaXNwbGF5OiBncmlkO1xuICAgIGdyaWQtdGVtcGxhdGUtY29sdW1uczogMWZyIDFmcjtcbiAgICBnYXA6IDhweDtcbiAgfVxuXG4gIC5jaGVja2JveCB7XG4gICAgZGlzcGxheTogZmxleCAhaW1wb3J0YW50O1xuICAgIGdyaWQtdGVtcGxhdGUtY29sdW1uczogbm9uZTtcbiAgICBmbGV4LWRpcmVjdGlvbjogcm93O1xuICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gICAgY29sb3I6IHZhcigtLWZpZ21hLWNvbG9yLXRleHQpO1xuICB9XG5cbiAgLmNoZWNrYm94IGlucHV0IHtcbiAgICBtYXJnaW46IDA7XG4gIH1cblxuICBmb290ZXIge1xuICAgIGRpc3BsYXk6IGdyaWQ7XG4gICAgZ3JpZC10ZW1wbGF0ZS1jb2x1bW5zOiAxZnIgMWZyO1xuICAgIGdhcDogOHB4O1xuICB9XG5cbiAgYnV0dG9uIHtcbiAgICBoZWlnaHQ6IDM0cHg7XG4gICAgYm9yZGVyOiAxcHggc29saWQgdmFyKC0tZmlnbWEtY29sb3ItYm9yZGVyKTtcbiAgICBib3JkZXItcmFkaXVzOiA2cHg7XG4gICAgY29sb3I6IHZhcigtLWZpZ21hLWNvbG9yLXRleHQpO1xuICAgIGJhY2tncm91bmQ6IHZhcigtLWZpZ21hLWNvbG9yLWJnKTtcbiAgICBmb250OiBpbmhlcml0O1xuICAgIGZvbnQtc2l6ZTogMTJweDtcbiAgICBmb250LXdlaWdodDogNjAwO1xuICAgIGN1cnNvcjogcG9pbnRlcjtcbiAgfVxuXG4gIGJ1dHRvbjpkaXNhYmxlZCB7XG4gICAgY29sb3I6IHZhcigtLWZpZ21hLWNvbG9yLXRleHQtZGlzYWJsZWQpO1xuICAgIGN1cnNvcjogZGVmYXVsdDtcbiAgfVxuXG4gICNyZXNldC1idXR0b24ge1xuICAgIGhlaWdodDogYXV0bztcbiAgICBib3JkZXI6IDA7XG4gICAgY29sb3I6IHZhcigtLWZpZ21hLWNvbG9yLXRleHQtYnJhbmQpO1xuICAgIGJhY2tncm91bmQ6IHRyYW5zcGFyZW50O1xuICAgIHBhZGRpbmc6IDA7XG4gIH1cblxuICAjbG9hZC1idXR0b24sXG4gICNpbnNlcnQtYnV0dG9uOm5vdCg6ZGlzYWJsZWQpIHtcbiAgICBjb2xvcjogdmFyKC0tZmlnbWEtY29sb3ItdGV4dC1vbmJyYW5kKTtcbiAgICBib3JkZXItY29sb3I6IHZhcigtLWZpZ21hLWNvbG9yLWJnLWJyYW5kKTtcbiAgICBiYWNrZ3JvdW5kOiB2YXIoLS1maWdtYS1jb2xvci1iZy1icmFuZCk7XG4gIH1cblxuICBAbWVkaWEgKG1heC13aWR0aDogNTYwcHgpIHtcbiAgICAuc2hlbGwge1xuICAgICAgZGlzcGxheTogZmxleDtcbiAgICAgIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG4gICAgfVxuXG4gICAgLm92ZXJsYXktcHJldmlldyB7XG4gICAgICBtaW4taGVpZ2h0OiAyNDBweDtcbiAgICB9XG5cbiAgICBjYW52YXMsXG4gICAgLnN2Zy1wcmV2aWV3IHN2ZyB7XG4gICAgICBoZWlnaHQ6IDI0MHB4O1xuICAgIH1cbiAgfVxuYDtcblxuZG9jdW1lbnQuaGVhZC5hcHBlbmRDaGlsZChPYmplY3QuYXNzaWduKGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJzdHlsZVwiKSwgeyB0ZXh0Q29udGVudDogY3NzIH0pKTtcblxuZnVuY3Rpb24gZ2V0T3B0aW9ucygpOiBJbWFnZVRyYWNlck9wdGlvbnMge1xuICBjb25zdCBzbW9vdGhuZXNzID0gTnVtYmVyKHNtb290aG5lc3NJbnB1dC52YWx1ZSk7XG4gIGNvbnN0IGN1cnZlID0gTnVtYmVyKGN1cnZlSW5wdXQudmFsdWUpO1xuICBjb25zdCBtb25vY2hyb21lID0gbW9ub2Nocm9tZUlucHV0LmNoZWNrZWQ7XG5cbiAgcmV0dXJuIHtcbiAgICBsdHJlczogTWF0aC5tYXgoMC4xLCBzbW9vdGhuZXNzIC8gMTApLFxuICAgIHF0cmVzOiBNYXRoLm1heCgwLjEsIGN1cnZlKSxcbiAgICBwYXRob21pdDogTnVtYmVyKGlnbm9yZUlucHV0LnZhbHVlKSxcbiAgICBudW1iZXJvZmNvbG9yczogbW9ub2Nocm9tZSA/IDIgOiA4LFxuICAgIGNvbG9ycXVhbnRjeWNsZXM6IDMsXG4gICAgc2NhbGU6IDEsXG4gICAgc3Ryb2tld2lkdGg6IDAsXG4gICAgYmx1cnJhZGl1czogMCxcbiAgICBibHVyZGVsdGE6IDIwLFxuICAgIGNvbG9yc2FtcGxpbmc6IDIsXG4gICAgcGFsOiBtb25vY2hyb21lXG4gICAgICA/IFtcbiAgICAgICAgICB7IHI6IDAsIGc6IDAsIGI6IDAsIGE6IDI1NSB9LFxuICAgICAgICAgIHsgcjogMjU1LCBnOiAyNTUsIGI6IDI1NSwgYTogMCB9LFxuICAgICAgICBdXG4gICAgICA6IHVuZGVmaW5lZCxcbiAgfTtcbn1cblxuZnVuY3Rpb24gc2V0U3RhdHVzKG1lc3NhZ2U6IHN0cmluZyk6IHZvaWQge1xuICBzdGF0dXNUZXh0LnRleHRDb250ZW50ID0gbWVzc2FnZTtcbn1cblxuZnVuY3Rpb24gcmVxdWVzdFNlbGVjdGVkTGF5ZXIoKTogdm9pZCB7XG4gIGxvYWRCdXR0b24uZGlzYWJsZWQgPSB0cnVlO1xuICBzZXRTdGF0dXMoXCJMb2FkaW5nIHNlbGVjdGVkIGxheWVyLi4uXCIpO1xuICBwYXJlbnQucG9zdE1lc3NhZ2UoeyBwbHVnaW5NZXNzYWdlOiB7IHR5cGU6IFwicmVxdWVzdC1zZWxlY3RlZC1pbWFnZVwiIH0gfSwgXCIqXCIpO1xufVxuXG5hc3luYyBmdW5jdGlvbiBsb2FkU2VsZWN0ZWRJbWFnZShtZXNzYWdlOiBFeHRyYWN0PFBsdWdpbk1lc3NhZ2UsIHsgdHlwZTogXCJzZWxlY3RlZC1pbWFnZVwiIH0+KTogUHJvbWlzZTx2b2lkPiB7XG4gIGxvYWRlZExheWVyTmFtZSA9IGAke21lc3NhZ2UubmFtZX0gdmVjdG9yYDtcbiAgc2VsZWN0ZWRMYXllcldpZHRoID0gbWVzc2FnZS53aWR0aDtcbiAgc2VsZWN0ZWRMYXllckhlaWdodCA9IG1lc3NhZ2UuaGVpZ2h0O1xuXG4gIGNvbnN0IGJ5dGVzID0gbWVzc2FnZS5ieXRlcy5zbGljZSgpO1xuICBjb25zdCBibG9iID0gbmV3IEJsb2IoW2J5dGVzXSwgeyB0eXBlOiBcImltYWdlL3BuZ1wiIH0pO1xuICBzb3VyY2VCaXRtYXAgPSBhd2FpdCBjcmVhdGVJbWFnZUJpdG1hcChibG9iKTtcbiAgY29uc3QgbWF4U2lkZSA9IDIwNDg7XG4gIGNvbnN0IHNjYWxlID0gTWF0aC5taW4oMSwgbWF4U2lkZSAvIE1hdGgubWF4KHNvdXJjZUJpdG1hcC53aWR0aCwgc291cmNlQml0bWFwLmhlaWdodCkpO1xuXG4gIHNvdXJjZUNhbnZhcy53aWR0aCA9IE1hdGgubWF4KDEsIE1hdGgucm91bmQoc291cmNlQml0bWFwLndpZHRoICogc2NhbGUpKTtcbiAgc291cmNlQ2FudmFzLmhlaWdodCA9IE1hdGgubWF4KDEsIE1hdGgucm91bmQoc291cmNlQml0bWFwLmhlaWdodCAqIHNjYWxlKSk7XG5cbiAgcHJldmlld1dyYXAuaGlkZGVuID0gZmFsc2U7XG4gIGhhc0ltYWdlID0gdHJ1ZTtcbiAgY3VycmVudFN2ZyA9IFwiXCI7XG4gIHN2Z1ByZXZpZXcuaW5uZXJIVE1MID0gXCJcIjtcbiAgdHJhY2VCdXR0b24uZGlzYWJsZWQgPSBmYWxzZTtcbiAgaW5zZXJ0QnV0dG9uLmRpc2FibGVkID0gdHJ1ZTtcbiAgbG9hZEJ1dHRvbi5kaXNhYmxlZCA9IGZhbHNlO1xuICBzZXRTdGF0dXMoYExvYWRlZCAke01hdGgucm91bmQobWVzc2FnZS53aWR0aCl9IHggJHtNYXRoLnJvdW5kKG1lc3NhZ2UuaGVpZ2h0KX0gbGF5ZXIuYCk7XG4gIHRyYWNlQ3VycmVudEltYWdlKCk7XG59XG5cbmZ1bmN0aW9uIGRyYXdTb3VyY2VGb3JUcmFjZSgpOiBJbWFnZURhdGEge1xuICBpZiAoIXNvdXJjZUJpdG1hcCkge1xuICAgIHRocm93IG5ldyBFcnJvcihcIk5vIHNlbGVjdGVkIGxheWVyIGxvYWRlZC5cIik7XG4gIH1cblxuICBjb25zdCBjb250ZXh0ID0gc291cmNlQ2FudmFzLmdldENvbnRleHQoXCIyZFwiLCB7IHdpbGxSZWFkRnJlcXVlbnRseTogdHJ1ZSB9KTtcbiAgaWYgKCFjb250ZXh0KSB7XG4gICAgdGhyb3cgbmV3IEVycm9yKFwiQ291bGQgbm90IHJlYWQgc2VsZWN0ZWQgbGF5ZXIgcGl4ZWxzLlwiKTtcbiAgfVxuXG4gIGNvbnRleHQuc2F2ZSgpO1xuICBjb250ZXh0LmNsZWFyUmVjdCgwLCAwLCBzb3VyY2VDYW52YXMud2lkdGgsIHNvdXJjZUNhbnZhcy5oZWlnaHQpO1xuICBjb250ZXh0LmZpbHRlciA9IE51bWJlcihibHVySW5wdXQudmFsdWUpID4gMCA/IGBibHVyKCR7Ymx1cklucHV0LnZhbHVlfXB4KWAgOiBcIm5vbmVcIjtcbiAgY29udGV4dC5kcmF3SW1hZ2Uoc291cmNlQml0bWFwLCAwLCAwLCBzb3VyY2VDYW52YXMud2lkdGgsIHNvdXJjZUNhbnZhcy5oZWlnaHQpO1xuICBjb250ZXh0LnJlc3RvcmUoKTtcblxuICBjb25zdCBpbWFnZURhdGEgPSBjb250ZXh0LmdldEltYWdlRGF0YSgwLCAwLCBzb3VyY2VDYW52YXMud2lkdGgsIHNvdXJjZUNhbnZhcy5oZWlnaHQpO1xuICBjb25zdCB0aHJlc2hvbGQgPSBOdW1iZXIodGhyZXNob2xkSW5wdXQudmFsdWUpO1xuICBjb25zdCBpbnZlcnQgPSBpbnZlcnRJbWFnZUlucHV0LmNoZWNrZWQ7XG5cbiAgaWYgKG1vbm9jaHJvbWVJbnB1dC5jaGVja2VkIHx8IGludmVydCkge1xuICAgIGZvciAobGV0IGluZGV4ID0gMDsgaW5kZXggPCBpbWFnZURhdGEuZGF0YS5sZW5ndGg7IGluZGV4ICs9IDQpIHtcbiAgICAgIGNvbnN0IHJlZCA9IGltYWdlRGF0YS5kYXRhW2luZGV4XTtcbiAgICAgIGNvbnN0IGdyZWVuID0gaW1hZ2VEYXRhLmRhdGFbaW5kZXggKyAxXTtcbiAgICAgIGNvbnN0IGJsdWUgPSBpbWFnZURhdGEuZGF0YVtpbmRleCArIDJdO1xuICAgICAgY29uc3QgYWxwaGEgPSBpbWFnZURhdGEuZGF0YVtpbmRleCArIDNdO1xuICAgICAgY29uc3QgbHVtaW5hbmNlID0gMC4yOTkgKiByZWQgKyAwLjU4NyAqIGdyZWVuICsgMC4xMTQgKiBibHVlO1xuICAgICAgY29uc3QgaXNJbmsgPSBpbnZlcnQgPyBsdW1pbmFuY2UgPiB0aHJlc2hvbGQgOiBsdW1pbmFuY2UgPCB0aHJlc2hvbGQ7XG4gICAgICBpbWFnZURhdGEuZGF0YVtpbmRleF0gPSBpc0luayA/IDAgOiAyNTU7XG4gICAgICBpbWFnZURhdGEuZGF0YVtpbmRleCArIDFdID0gaXNJbmsgPyAwIDogMjU1O1xuICAgICAgaW1hZ2VEYXRhLmRhdGFbaW5kZXggKyAyXSA9IGlzSW5rID8gMCA6IDI1NTtcbiAgICAgIGltYWdlRGF0YS5kYXRhW2luZGV4ICsgM10gPSBpc0luayA/IGFscGhhIDogMDtcbiAgICB9XG5cbiAgICBjbGVhbkJpbmFyeUltYWdlRGF0YShpbWFnZURhdGEsIE51bWJlcihjbGVhbnVwSW5wdXQudmFsdWUpKTtcbiAgICBjb250ZXh0LnB1dEltYWdlRGF0YShpbWFnZURhdGEsIDAsIDApO1xuICB9XG5cbiAgc291cmNlQ2FudmFzLnN0eWxlLm9wYWNpdHkgPSBmYWRlSW1hZ2VJbnB1dC5jaGVja2VkID8gXCIwLjI4XCIgOiBcIjFcIjtcbiAgcmV0dXJuIGltYWdlRGF0YTtcbn1cblxuZnVuY3Rpb24gY2xlYW5CaW5hcnlJbWFnZURhdGEoaW1hZ2VEYXRhOiBJbWFnZURhdGEsIGl0ZXJhdGlvbnM6IG51bWJlcik6IHZvaWQge1xuICBjb25zdCB3aWR0aCA9IGltYWdlRGF0YS53aWR0aDtcbiAgY29uc3QgaGVpZ2h0ID0gaW1hZ2VEYXRhLmhlaWdodDtcbiAgY29uc3QgcGl4ZWxDb3VudCA9IHdpZHRoICogaGVpZ2h0O1xuICBsZXQgbWFzayA9IG5ldyBVaW50OEFycmF5KHBpeGVsQ291bnQpO1xuXG4gIGZvciAobGV0IHBpeGVsID0gMDsgcGl4ZWwgPCBwaXhlbENvdW50OyBwaXhlbCArPSAxKSB7XG4gICAgY29uc3Qgb2Zmc2V0ID0gcGl4ZWwgKiA0O1xuICAgIG1hc2tbcGl4ZWxdID0gaW1hZ2VEYXRhLmRhdGFbb2Zmc2V0ICsgM10gPiAwICYmIGltYWdlRGF0YS5kYXRhW29mZnNldF0gPCAxMjggPyAxIDogMDtcbiAgfVxuXG4gIGZvciAobGV0IHBhc3MgPSAwOyBwYXNzIDwgaXRlcmF0aW9uczsgcGFzcyArPSAxKSB7XG4gICAgY29uc3QgbmV4dCA9IG5ldyBVaW50OEFycmF5KHBpeGVsQ291bnQpO1xuXG4gICAgZm9yIChsZXQgeSA9IDA7IHkgPCBoZWlnaHQ7IHkgKz0gMSkge1xuICAgICAgZm9yIChsZXQgeCA9IDA7IHggPCB3aWR0aDsgeCArPSAxKSB7XG4gICAgICAgIGxldCBpbmtOZWlnaGJvcnMgPSAwO1xuXG4gICAgICAgIGZvciAobGV0IG55ID0gLTE7IG55IDw9IDE7IG55ICs9IDEpIHtcbiAgICAgICAgICBmb3IgKGxldCBueCA9IC0xOyBueCA8PSAxOyBueCArPSAxKSB7XG4gICAgICAgICAgICBjb25zdCBweCA9IHggKyBueDtcbiAgICAgICAgICAgIGNvbnN0IHB5ID0geSArIG55O1xuICAgICAgICAgICAgaWYgKHB4IDwgMCB8fCBweCA+PSB3aWR0aCB8fCBweSA8IDAgfHwgcHkgPj0gaGVpZ2h0KSB7XG4gICAgICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICBpbmtOZWlnaGJvcnMgKz0gbWFza1tweSAqIHdpZHRoICsgcHhdO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIG5leHRbeSAqIHdpZHRoICsgeF0gPSBpbmtOZWlnaGJvcnMgPj0gNSA/IDEgOiAwO1xuICAgICAgfVxuICAgIH1cblxuICAgIG1hc2sgPSBuZXh0O1xuICB9XG5cbiAgZm9yIChsZXQgcGl4ZWwgPSAwOyBwaXhlbCA8IHBpeGVsQ291bnQ7IHBpeGVsICs9IDEpIHtcbiAgICBjb25zdCBvZmZzZXQgPSBwaXhlbCAqIDQ7XG4gICAgY29uc3QgaW5rID0gbWFza1twaXhlbF0gPT09IDE7XG4gICAgaW1hZ2VEYXRhLmRhdGFbb2Zmc2V0XSA9IGluayA/IDAgOiAyNTU7XG4gICAgaW1hZ2VEYXRhLmRhdGFbb2Zmc2V0ICsgMV0gPSBpbmsgPyAwIDogMjU1O1xuICAgIGltYWdlRGF0YS5kYXRhW29mZnNldCArIDJdID0gaW5rID8gMCA6IDI1NTtcbiAgICBpbWFnZURhdGEuZGF0YVtvZmZzZXQgKyAzXSA9IGluayA/IDI1NSA6IDA7XG4gIH1cbn1cblxuZnVuY3Rpb24gZXh0cmFjdFBvaW50cyhzdmc6IHN0cmluZyk6IHN0cmluZyB7XG4gIGlmICghc2hvd1BvaW50c0lucHV0LmNoZWNrZWQpIHtcbiAgICByZXR1cm4gXCJcIjtcbiAgfVxuXG4gIGNvbnN0IHBvaW50czogc3RyaW5nW10gPSBbXTtcbiAgY29uc3QgcGF0aFJlZ2V4ID0gLzxwYXRoW14+XSogZD1cIihbXlwiXSspXCIvZztcbiAgbGV0IG1hdGNoOiBSZWdFeHBFeGVjQXJyYXkgfCBudWxsO1xuXG4gIHdoaWxlICgobWF0Y2ggPSBwYXRoUmVnZXguZXhlYyhzdmcpKSkge1xuICAgIGNvbnN0IG51bWJlcnMgPSBtYXRjaFsxXS5tYXRjaCgvLT9cXGQqXFwuP1xcZCsoPzplWy0rXT9cXGQrKT8vZ2kpPy5tYXAoTnVtYmVyKSA/PyBbXTtcbiAgICBmb3IgKGxldCBpbmRleCA9IDA7IGluZGV4IDwgbnVtYmVycy5sZW5ndGggLSAxOyBpbmRleCArPSAyKSB7XG4gICAgICBwb2ludHMucHVzaChgPGNpcmNsZSBjbGFzcz1cInRyYWNlLXBvaW50XCIgY3g9XCIke251bWJlcnNbaW5kZXhdfVwiIGN5PVwiJHtudW1iZXJzW2luZGV4ICsgMV19XCIgcj1cIjEuN1wiIC8+YCk7XG4gICAgfVxuICB9XG5cbiAgcmV0dXJuIHBvaW50cy5qb2luKFwiXCIpO1xufVxuXG5mdW5jdGlvbiByZW5kZXJPdmVybGF5KHN2Zzogc3RyaW5nKTogdm9pZCB7XG4gIGlmICghc2hvd1BhdGhJbnB1dC5jaGVja2VkICYmICFzaG93UG9pbnRzSW5wdXQuY2hlY2tlZCkge1xuICAgIHN2Z1ByZXZpZXcuaW5uZXJIVE1MID0gXCJcIjtcbiAgICByZXR1cm47XG4gIH1cblxuICBjb25zdCBwYXJzZXIgPSBuZXcgRE9NUGFyc2VyKCk7XG4gIGNvbnN0IGRvY3VtZW50U3ZnID0gcGFyc2VyLnBhcnNlRnJvbVN0cmluZyhzdmcsIFwiaW1hZ2Uvc3ZnK3htbFwiKS5kb2N1bWVudEVsZW1lbnQ7XG4gIGNvbnN0IHZpZXdCb3ggPVxuICAgIGRvY3VtZW50U3ZnLmdldEF0dHJpYnV0ZShcInZpZXdCb3hcIikgPz9cbiAgICBgMCAwICR7ZG9jdW1lbnRTdmcuZ2V0QXR0cmlidXRlKFwid2lkdGhcIikgPz8gc291cmNlQ2FudmFzLndpZHRofSAke2RvY3VtZW50U3ZnLmdldEF0dHJpYnV0ZShcImhlaWdodFwiKSA/PyBzb3VyY2VDYW52YXMuaGVpZ2h0fWA7XG4gIGNvbnN0IHBvaW50cyA9IGV4dHJhY3RQb2ludHMoc3ZnKTtcbiAgY29uc3QgcGF0aE1hcmt1cCA9IHNob3dQYXRoSW5wdXQuY2hlY2tlZCA/IHN2Zy5yZXBsYWNlKC88c3ZnW14+XSo+fDxcXC9zdmc+L2csIFwiXCIpIDogXCJcIjtcblxuICBzdmdQcmV2aWV3LmlubmVySFRNTCA9IGA8c3ZnIHZpZXdCb3g9XCIke3ZpZXdCb3h9XCIgeG1sbnM9XCJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2Z1wiPiR7cGF0aE1hcmt1cH0ke3BvaW50c308L3N2Zz5gO1xufVxuXG5mdW5jdGlvbiBidWlsZFBvdHJhY2VTdmcoaW1hZ2VEYXRhOiBJbWFnZURhdGEsIG1vZGU6IFwicHJldmlld1wiIHwgXCJpbnNlcnRcIik6IHN0cmluZyB7XG4gIHJldHVybiBidWlsZFBvdHJhY2VTdmdGcm9tSW1hZ2VEYXRhKFxuICAgIGltYWdlRGF0YSxcbiAgICBtb2RlID09PSBcImluc2VydFwiID8gTWF0aC5tYXgoMSwgc2VsZWN0ZWRMYXllcldpZHRoKSA6IHNvdXJjZUNhbnZhcy53aWR0aCxcbiAgICBtb2RlID09PSBcImluc2VydFwiID8gTWF0aC5tYXgoMSwgc2VsZWN0ZWRMYXllckhlaWdodCkgOiBzb3VyY2VDYW52YXMuaGVpZ2h0LFxuICApO1xufVxuXG5mdW5jdGlvbiBidWlsZFBvdHJhY2VTdmdGcm9tSW1hZ2VEYXRhKGltYWdlRGF0YTogSW1hZ2VEYXRhLCB3aWR0aDogbnVtYmVyLCBoZWlnaHQ6IG51bWJlcik6IHN0cmluZyB7XG4gIGNvbnN0IHRocmVzaG9sZCA9IE51bWJlcih0aHJlc2hvbGRJbnB1dC52YWx1ZSk7XG4gIGNvbnN0IGJpdG1hcCA9IGltYWdlRGF0YVRvQml0bWFwKGltYWdlRGF0YSwgdGhyZXNob2xkLCAhaW52ZXJ0SW1hZ2VJbnB1dC5jaGVja2VkKTtcbiAgY29uc3QgcGF0aHMgPSB0cmFjZUJpdG1hcChiaXRtYXAsIHtcbiAgICB0dXJucG9saWN5OiBcIm1pbm9yaXR5XCIsXG4gICAgdHVyZHNpemU6IE51bWJlcihpZ25vcmVJbnB1dC52YWx1ZSksXG4gICAgb3B0Y3VydmU6IHRydWUsXG4gICAgYWxwaGFtYXg6IE51bWJlcihzbW9vdGhuZXNzSW5wdXQudmFsdWUpIC8gMTAsXG4gICAgb3B0dG9sZXJhbmNlOiBOdW1iZXIoY3VydmVJbnB1dC52YWx1ZSksXG4gIH0pO1xuICBjb25zdCB0cmFjZWRTdmcgPSBnZXRTVkcocGF0aHMsIDEsIFwiZmlsbFwiKTtcbiAgY29uc3QgcGF0aCA9IHRyYWNlZFN2Zy5tYXRjaCgvPHBhdGhbXj5dKiBkPVwiKFteXCJdKylcIi8pPy5bMV0gPz8gXCJcIjtcblxuICByZXR1cm4gYDxzdmcgd2lkdGg9XCIke3dpZHRofVwiIGhlaWdodD1cIiR7aGVpZ2h0fVwiIHZpZXdCb3g9XCIwIDAgJHtpbWFnZURhdGEud2lkdGh9ICR7aW1hZ2VEYXRhLmhlaWdodH1cIiB4bWxucz1cImh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnXCI+PHBhdGggZD1cIiR7cGF0aH1cIiBmaWxsPVwiYmxhY2tcIiBmaWxsLXJ1bGU9XCJldmVub2RkXCIvPjwvc3ZnPmA7XG59XG5cbmZ1bmN0aW9uIHRyYWNlQ3VycmVudEltYWdlKCk6IHZvaWQge1xuICBpZiAoIWhhc0ltYWdlKSB7XG4gICAgcmV0dXJuO1xuICB9XG5cbiAgY29uc3QgaW1hZ2VEYXRhID0gZHJhd1NvdXJjZUZvclRyYWNlKCk7XG4gIGlmIChtb25vY2hyb21lSW5wdXQuY2hlY2tlZCkge1xuICAgIGNvbnN0IHByZXZpZXdTdmcgPSBidWlsZFBvdHJhY2VTdmcoaW1hZ2VEYXRhLCBcInByZXZpZXdcIik7XG4gICAgY3VycmVudFN2ZyA9IGJ1aWxkUG90cmFjZVN2ZyhpbWFnZURhdGEsIFwiaW5zZXJ0XCIpO1xuICAgIHJlbmRlck92ZXJsYXkocHJldmlld1N2Zyk7XG4gIH0gZWxzZSB7XG4gICAgY3VycmVudFN2ZyA9IEltYWdlVHJhY2VyLmltYWdlZGF0YVRvU1ZHKGltYWdlRGF0YSwgZ2V0T3B0aW9ucygpKTtcbiAgICByZW5kZXJPdmVybGF5KGN1cnJlbnRTdmcpO1xuICB9XG4gIGluc2VydEJ1dHRvbi5kaXNhYmxlZCA9IGZhbHNlO1xuICBzZXRTdGF0dXMoXCJUcmFjZSByZWFkeS5cIik7XG59XG5cbmZ1bmN0aW9uIGluc2VydFN2ZygpOiB2b2lkIHtcbiAgaWYgKCFjdXJyZW50U3ZnKSB7XG4gICAgcmV0dXJuO1xuICB9XG5cbiAgaWYgKHNwbGl0R3JpZElucHV0LmNoZWNrZWQgJiYgbW9ub2Nocm9tZUlucHV0LmNoZWNrZWQpIHtcbiAgICBjb25zdCBzcGxpdFN2Z3MgPSBidWlsZFNwbGl0R3JpZFN2Z3MoKTtcbiAgICBwYXJlbnQucG9zdE1lc3NhZ2UoXG4gICAgICB7XG4gICAgICAgIHBsdWdpbk1lc3NhZ2U6IHtcbiAgICAgICAgICB0eXBlOiBcImluc2VydC1zdmdzXCIsXG4gICAgICAgICAgc3Znczogc3BsaXRTdmdzLFxuICAgICAgICB9LFxuICAgICAgfSxcbiAgICAgIFwiKlwiLFxuICAgICk7XG4gICAgcmV0dXJuO1xuICB9XG5cbiAgcGFyZW50LnBvc3RNZXNzYWdlKFxuICAgIHtcbiAgICAgIHBsdWdpbk1lc3NhZ2U6IHtcbiAgICAgICAgdHlwZTogXCJpbnNlcnQtc3ZnXCIsXG4gICAgICAgIHN2ZzogY3VycmVudFN2ZyxcbiAgICAgICAgbmFtZTogbG9hZGVkTGF5ZXJOYW1lLFxuICAgICAgfSxcbiAgICB9LFxuICAgIFwiKlwiLFxuICApO1xufVxuXG5mdW5jdGlvbiBidWlsZFNwbGl0R3JpZFN2Z3MoKTogQXJyYXk8eyBzdmc6IHN0cmluZzsgbmFtZTogc3RyaW5nOyB4OiBudW1iZXI7IHk6IG51bWJlciB9PiB7XG4gIGNvbnN0IGNvbHMgPSBjbGFtcEludGVnZXIoTnVtYmVyKGdyaWRDb2xzSW5wdXQudmFsdWUpLCAxLCAxMik7XG4gIGNvbnN0IHJvd3MgPSBjbGFtcEludGVnZXIoTnVtYmVyKGdyaWRSb3dzSW5wdXQudmFsdWUpLCAxLCAxMik7XG4gIGNvbnN0IGltYWdlRGF0YSA9IGRyYXdTb3VyY2VGb3JUcmFjZSgpO1xuICBjb25zdCBjZWxsV2lkdGggPSBNYXRoLmZsb29yKGltYWdlRGF0YS53aWR0aCAvIGNvbHMpO1xuICBjb25zdCBjZWxsSGVpZ2h0ID0gTWF0aC5mbG9vcihpbWFnZURhdGEuaGVpZ2h0IC8gcm93cyk7XG4gIGNvbnN0IGxheWVyQ2VsbFdpZHRoID0gTWF0aC5tYXgoMSwgc2VsZWN0ZWRMYXllcldpZHRoIC8gY29scyk7XG4gIGNvbnN0IGxheWVyQ2VsbEhlaWdodCA9IE1hdGgubWF4KDEsIHNlbGVjdGVkTGF5ZXJIZWlnaHQgLyByb3dzKTtcbiAgY29uc3Qgc3ZnczogQXJyYXk8eyBzdmc6IHN0cmluZzsgbmFtZTogc3RyaW5nOyB4OiBudW1iZXI7IHk6IG51bWJlciB9PiA9IFtdO1xuXG4gIGZvciAobGV0IHJvdyA9IDA7IHJvdyA8IHJvd3M7IHJvdyArPSAxKSB7XG4gICAgZm9yIChsZXQgY29sID0gMDsgY29sIDwgY29sczsgY29sICs9IDEpIHtcbiAgICAgIGNvbnN0IHggPSBjb2wgKiBjZWxsV2lkdGg7XG4gICAgICBjb25zdCB5ID0gcm93ICogY2VsbEhlaWdodDtcbiAgICAgIGNvbnN0IHdpZHRoID0gY29sID09PSBjb2xzIC0gMSA/IGltYWdlRGF0YS53aWR0aCAtIHggOiBjZWxsV2lkdGg7XG4gICAgICBjb25zdCBoZWlnaHQgPSByb3cgPT09IHJvd3MgLSAxID8gaW1hZ2VEYXRhLmhlaWdodCAtIHkgOiBjZWxsSGVpZ2h0O1xuICAgICAgY29uc3QgY3JvcCA9IGNyb3BJbWFnZURhdGEoaW1hZ2VEYXRhLCB4LCB5LCB3aWR0aCwgaGVpZ2h0KTtcblxuICAgICAgc3Zncy5wdXNoKHtcbiAgICAgICAgc3ZnOiBidWlsZFBvdHJhY2VTdmdGcm9tSW1hZ2VEYXRhKGNyb3AsIGxheWVyQ2VsbFdpZHRoLCBsYXllckNlbGxIZWlnaHQpLFxuICAgICAgICBuYW1lOiBgJHtsb2FkZWRMYXllck5hbWV9ICR7cm93ICsgMX0tJHtjb2wgKyAxfWAsXG4gICAgICAgIHg6IGNvbCAqIGxheWVyQ2VsbFdpZHRoLFxuICAgICAgICB5OiByb3cgKiBsYXllckNlbGxIZWlnaHQsXG4gICAgICB9KTtcbiAgICB9XG4gIH1cblxuICByZXR1cm4gc3Zncztcbn1cblxuZnVuY3Rpb24gY3JvcEltYWdlRGF0YShpbWFnZURhdGE6IEltYWdlRGF0YSwgeDogbnVtYmVyLCB5OiBudW1iZXIsIHdpZHRoOiBudW1iZXIsIGhlaWdodDogbnVtYmVyKTogSW1hZ2VEYXRhIHtcbiAgY29uc3QgY3JvcCA9IG5ldyBJbWFnZURhdGEod2lkdGgsIGhlaWdodCk7XG5cbiAgZm9yIChsZXQgcm93ID0gMDsgcm93IDwgaGVpZ2h0OyByb3cgKz0gMSkge1xuICAgIGNvbnN0IHNvdXJjZVN0YXJ0ID0gKCh5ICsgcm93KSAqIGltYWdlRGF0YS53aWR0aCArIHgpICogNDtcbiAgICBjb25zdCBzb3VyY2VFbmQgPSBzb3VyY2VTdGFydCArIHdpZHRoICogNDtcbiAgICBjb25zdCB0YXJnZXRTdGFydCA9IHJvdyAqIHdpZHRoICogNDtcbiAgICBjcm9wLmRhdGEuc2V0KGltYWdlRGF0YS5kYXRhLnNsaWNlKHNvdXJjZVN0YXJ0LCBzb3VyY2VFbmQpLCB0YXJnZXRTdGFydCk7XG4gIH1cblxuICByZXR1cm4gY3JvcDtcbn1cblxuZnVuY3Rpb24gY2xhbXBJbnRlZ2VyKHZhbHVlOiBudW1iZXIsIG1pbjogbnVtYmVyLCBtYXg6IG51bWJlcik6IG51bWJlciB7XG4gIGlmICghTnVtYmVyLmlzRmluaXRlKHZhbHVlKSkge1xuICAgIHJldHVybiBtaW47XG4gIH1cblxuICByZXR1cm4gTWF0aC5tYXgobWluLCBNYXRoLm1pbihtYXgsIE1hdGgucm91bmQodmFsdWUpKSk7XG59XG5cbndpbmRvdy5vbm1lc3NhZ2UgPSAoZXZlbnQ6IE1lc3NhZ2VFdmVudDx7IHBsdWdpbk1lc3NhZ2U/OiBQbHVnaW5NZXNzYWdlIH0+KSA9PiB7XG4gIGNvbnN0IG1lc3NhZ2UgPSBldmVudC5kYXRhLnBsdWdpbk1lc3NhZ2U7XG4gIGlmICghbWVzc2FnZSkge1xuICAgIHJldHVybjtcbiAgfVxuXG4gIGlmIChtZXNzYWdlLnR5cGUgPT09IFwic2VsZWN0aW9uLWNoYW5nZWRcIikge1xuICAgIHNlbGVjdGlvbk5hbWUudGV4dENvbnRlbnQgPVxuICAgICAgbWVzc2FnZS5jb3VudCA9PT0gMCA/IFwiTm8gbGF5ZXIgc2VsZWN0ZWRcIiA6IG1lc3NhZ2UuY291bnQgPT09IDEgPyBtZXNzYWdlLm5hbWUgOiBgJHttZXNzYWdlLmNvdW50fSBsYXllcnMgc2VsZWN0ZWRgO1xuICAgIHJldHVybjtcbiAgfVxuXG4gIGlmIChtZXNzYWdlLnR5cGUgPT09IFwic2VsZWN0aW9uLWVycm9yXCIpIHtcbiAgICBsb2FkQnV0dG9uLmRpc2FibGVkID0gZmFsc2U7XG4gICAgc2V0U3RhdHVzKG1lc3NhZ2UubWVzc2FnZSk7XG4gICAgcmV0dXJuO1xuICB9XG5cbiAgbG9hZFNlbGVjdGVkSW1hZ2UobWVzc2FnZSkuY2F0Y2goKGVycm9yKSA9PiB7XG4gICAgbG9hZEJ1dHRvbi5kaXNhYmxlZCA9IGZhbHNlO1xuICAgIGNvbnN0IHJlYXNvbiA9IGVycm9yIGluc3RhbmNlb2YgRXJyb3IgPyBlcnJvci5tZXNzYWdlIDogXCJTZWxlY3RlZCBsYXllciBsb2FkIGZhaWxlZC5cIjtcbiAgICBzZXRTdGF0dXMocmVhc29uKTtcbiAgfSk7XG59O1xuXG5sb2FkQnV0dG9uLmFkZEV2ZW50TGlzdGVuZXIoXCJjbGlja1wiLCByZXF1ZXN0U2VsZWN0ZWRMYXllcik7XG5yZXNldEJ1dHRvbi5hZGRFdmVudExpc3RlbmVyKFwiY2xpY2tcIiwgKCkgPT4ge1xuICBzaG93UGF0aElucHV0LmNoZWNrZWQgPSB0cnVlO1xuICBzaG93UG9pbnRzSW5wdXQuY2hlY2tlZCA9IGZhbHNlO1xuICBmYWRlSW1hZ2VJbnB1dC5jaGVja2VkID0gZmFsc2U7XG4gIGludmVydEltYWdlSW5wdXQuY2hlY2tlZCA9IGZhbHNlO1xuICBibHVySW5wdXQudmFsdWUgPSBcIjFcIjtcbiAgY2xlYW51cElucHV0LnZhbHVlID0gXCIxXCI7XG4gIHRocmVzaG9sZElucHV0LnZhbHVlID0gXCIxMjhcIjtcbiAgaWdub3JlSW5wdXQudmFsdWUgPSBcIjJcIjtcbiAgc21vb3RobmVzc0lucHV0LnZhbHVlID0gXCI2XCI7XG4gIGN1cnZlSW5wdXQudmFsdWUgPSBcIjAuNlwiO1xuICBtb25vY2hyb21lSW5wdXQuY2hlY2tlZCA9IHRydWU7XG4gIHNwbGl0R3JpZElucHV0LmNoZWNrZWQgPSBmYWxzZTtcbiAgZ3JpZENvbHNJbnB1dC52YWx1ZSA9IFwiNFwiO1xuICBncmlkUm93c0lucHV0LnZhbHVlID0gXCI0XCI7XG4gIGlmIChoYXNJbWFnZSkge1xuICAgIHRyYWNlQ3VycmVudEltYWdlKCk7XG4gIH1cbn0pO1xudHJhY2VCdXR0b24uYWRkRXZlbnRMaXN0ZW5lcihcImNsaWNrXCIsIHRyYWNlQ3VycmVudEltYWdlKTtcbmluc2VydEJ1dHRvbi5hZGRFdmVudExpc3RlbmVyKFwiY2xpY2tcIiwgaW5zZXJ0U3ZnKTtcblxuZm9yIChjb25zdCBpbnB1dCBvZiBbXG4gIHNob3dQYXRoSW5wdXQsXG4gIHNob3dQb2ludHNJbnB1dCxcbiAgZmFkZUltYWdlSW5wdXQsXG4gIGludmVydEltYWdlSW5wdXQsXG4gIGJsdXJJbnB1dCxcbiAgY2xlYW51cElucHV0LFxuICB0aHJlc2hvbGRJbnB1dCxcbiAgaWdub3JlSW5wdXQsXG4gIHNtb290aG5lc3NJbnB1dCxcbiAgY3VydmVJbnB1dCxcbiAgbW9ub2Nocm9tZUlucHV0LFxuICBzcGxpdEdyaWRJbnB1dCxcbiAgZ3JpZENvbHNJbnB1dCxcbiAgZ3JpZFJvd3NJbnB1dCxcbl0pIHtcbiAgaW5wdXQuYWRkRXZlbnRMaXN0ZW5lcihcImlucHV0XCIsICgpID0+IHtcbiAgICBpZiAoaGFzSW1hZ2UpIHtcbiAgICAgIHRyYWNlQ3VycmVudEltYWdlKCk7XG4gICAgfVxuICB9KTtcbn1cblxucmVxdWVzdFNlbGVjdGVkTGF5ZXIoKTtcbiJdLAogICJtYXBwaW5ncyI6ICI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUE7QUFBQTtBQXFDQSxPQUFDLFdBQVU7QUFBRTtBQUViLGlCQUFTLGNBQWE7QUFDckIsY0FBSSxRQUFRO0FBRVosZUFBSyxnQkFBZ0I7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQSxVQVVyQixLQUFLLGFBQWEsU0FBVSxLQUFLLFVBQVUsU0FBUztBQUNuRCxzQkFBVSxNQUFNLGFBQWEsT0FBTztBQUVwQyxrQkFBTTtBQUFBLGNBQ0w7QUFBQSxjQUNBLFNBQVMsUUFBTztBQUNmO0FBQUEsa0JBQ0MsTUFBTSxlQUFnQixNQUFNLFdBQVcsTUFBTSxHQUFHLE9BQVE7QUFBQSxnQkFDekQ7QUFBQSxjQUNEO0FBQUEsY0FDQTtBQUFBLFlBQ0Q7QUFBQSxVQUNEO0FBQUE7QUFBQSxVQUdBLEtBQUssaUJBQWlCLFNBQVUsTUFBTSxTQUFTO0FBQzlDLHNCQUFVLE1BQU0sYUFBYSxPQUFPO0FBRXBDLGdCQUFJLEtBQUssTUFBTSxxQkFBc0IsTUFBTSxPQUFRO0FBRW5ELG1CQUFPLE1BQU0sYUFBYSxJQUFJLE9BQU87QUFBQSxVQUN0QztBQUFBO0FBQUE7QUFBQSxVQUlBLEtBQUssbUJBQW1CLFNBQVUsS0FBSyxVQUFVLFNBQVM7QUFDekQsc0JBQVUsTUFBTSxhQUFhLE9BQU87QUFFcEMsa0JBQU07QUFBQSxjQUNKO0FBQUEsY0FDQSxTQUFTLFFBQU87QUFDZjtBQUFBLGtCQUNDLE1BQU0scUJBQXNCLE1BQU0sV0FBVyxNQUFNLEdBQUcsT0FBUTtBQUFBLGdCQUMvRDtBQUFBLGNBQ0Q7QUFBQSxjQUNBO0FBQUEsWUFDRjtBQUFBLFVBQ0Q7QUFBQTtBQUFBLFVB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LE1BQU0sRUFBRSxJQUFJLEdBQUcsQ0FBQyxFQUFFLE1BQU0sR0FBRyxDQUFDLEVBQUUsSUFBSSxHQUFHLENBQUMsRUFBRSxLQUFLLEdBQUcsQ0FBQyxFQUFFLElBQ3BILENBQUMsT0FBTztBQUFBLFlBQ1o7QUFFQSxtQkFBTztBQUFBLFVBQ1I7QUFBQTtBQUFBLFVBSUEsS0FBSywyQkFBMkI7QUFBQSxZQUMvQixDQUFDLENBQUMsSUFBRyxJQUFHLElBQUcsRUFBRSxHQUFHLENBQUMsSUFBRyxJQUFHLElBQUcsRUFBRSxHQUFHLENBQUMsSUFBRyxJQUFHLElBQUcsRUFBRSxHQUFHLENBQUMsSUFBRyxJQUFHLElBQUcsRUFBRSxDQUFDO0FBQUE7QUFBQSxZQUMzRCxDQUFDLENBQUUsR0FBRyxHQUFHLEdBQUUsRUFBRSxHQUFHLENBQUMsSUFBRyxJQUFHLElBQUcsRUFBRSxHQUFHLENBQUMsSUFBRyxJQUFHLElBQUcsRUFBRSxHQUFHLENBQUUsR0FBRyxHQUFFLElBQUksQ0FBQyxDQUFDO0FBQUEsWUFDM0QsQ0FBQyxDQUFDLElBQUcsSUFBRyxJQUFHLEVBQUUsR0FBRyxDQUFDLElBQUcsSUFBRyxJQUFHLEVBQUUsR0FBRyxDQUFFLEdBQUcsR0FBRyxHQUFFLEVBQUUsR0FBRyxDQUFFLEdBQUcsR0FBRyxHQUFHLENBQUMsQ0FBQztBQUFBLFlBQzNELENBQUMsQ0FBRSxHQUFHLEdBQUcsR0FBRyxDQUFDLEdBQUcsQ0FBQyxJQUFHLElBQUcsSUFBRyxFQUFFLEdBQUcsQ0FBRSxHQUFHLEdBQUUsSUFBSSxDQUFDLEdBQUcsQ0FBQyxJQUFHLElBQUcsSUFBRyxFQUFFLENBQUM7QUFBQSxZQUUzRCxDQUFDLENBQUMsSUFBRyxJQUFHLElBQUcsRUFBRSxHQUFHLENBQUUsR0FBRyxHQUFHLEdBQUcsQ0FBQyxHQUFHLENBQUUsR0FBRyxHQUFHLEdBQUcsQ0FBQyxHQUFHLENBQUMsSUFBRyxJQUFHLElBQUcsRUFBRSxDQUFDO0FBQUEsWUFDM0QsQ0FBQyxDQUFDLElBQUksR0FBRyxHQUFHLENBQUMsR0FBRyxDQUFDLElBQUksR0FBRSxJQUFJLENBQUMsR0FBRyxDQUFFLEdBQUcsR0FBRyxHQUFFLEVBQUUsR0FBRyxDQUFFLEdBQUcsR0FBRyxHQUFHLENBQUMsQ0FBQztBQUFBLFlBQzNELENBQUMsQ0FBQyxJQUFHLElBQUcsSUFBRyxFQUFFLEdBQUcsQ0FBRSxHQUFHLEdBQUcsR0FBRSxFQUFFLEdBQUcsQ0FBQyxJQUFHLElBQUcsSUFBRyxFQUFFLEdBQUcsQ0FBRSxHQUFHLEdBQUcsR0FBRyxDQUFDLENBQUM7QUFBQSxZQUMzRCxDQUFDLENBQUUsR0FBRyxHQUFHLEdBQUcsQ0FBQyxHQUFHLENBQUUsR0FBRyxHQUFFLElBQUksQ0FBQyxHQUFHLENBQUMsSUFBRyxJQUFHLElBQUcsRUFBRSxHQUFHLENBQUMsSUFBRyxJQUFHLElBQUcsRUFBRSxDQUFDO0FBQUEsWUFFM0QsQ0FBQyxDQUFFLEdBQUcsR0FBRyxHQUFHLENBQUMsR0FBRyxDQUFFLEdBQUcsR0FBRSxJQUFJLENBQUMsR0FBRyxDQUFDLElBQUcsSUFBRyxJQUFHLEVBQUUsR0FBRyxDQUFDLElBQUcsSUFBRyxJQUFHLEVBQUUsQ0FBQztBQUFBLFlBQzNELENBQUMsQ0FBQyxJQUFHLElBQUcsSUFBRyxFQUFFLEdBQUcsQ0FBRSxHQUFHLEdBQUcsR0FBRSxFQUFFLEdBQUcsQ0FBQyxJQUFHLElBQUcsSUFBRyxFQUFFLEdBQUcsQ0FBRSxHQUFHLEdBQUcsR0FBRyxDQUFDLENBQUM7QUFBQSxZQUMzRCxDQUFDLENBQUMsSUFBSSxHQUFHLEdBQUUsRUFBRSxHQUFHLENBQUMsSUFBSSxHQUFHLEdBQUcsQ0FBQyxHQUFHLENBQUMsSUFBSSxHQUFHLEdBQUcsQ0FBQyxHQUFHLENBQUMsSUFBSSxHQUFFLElBQUksQ0FBQyxDQUFDO0FBQUEsWUFDM0QsQ0FBQyxDQUFDLElBQUcsSUFBRyxJQUFHLEVBQUUsR0FBRyxDQUFFLEdBQUcsR0FBRyxHQUFHLENBQUMsR0FBRyxDQUFFLEdBQUcsR0FBRyxHQUFHLENBQUMsR0FBRyxDQUFDLElBQUcsSUFBRyxJQUFHLEVBQUUsQ0FBQztBQUFBLFlBRTNELENBQUMsQ0FBRSxHQUFHLEdBQUcsR0FBRyxDQUFDLEdBQUcsQ0FBQyxJQUFHLElBQUcsSUFBRyxFQUFFLEdBQUcsQ0FBRSxHQUFHLEdBQUUsSUFBSSxDQUFDLEdBQUcsQ0FBQyxJQUFHLElBQUcsSUFBRyxFQUFFLENBQUM7QUFBQSxZQUMzRCxDQUFDLENBQUMsSUFBRyxJQUFHLElBQUcsRUFBRSxHQUFHLENBQUMsSUFBRyxJQUFHLElBQUcsRUFBRSxHQUFHLENBQUUsR0FBRyxHQUFHLEdBQUUsRUFBRSxHQUFHLENBQUUsR0FBRyxHQUFHLEdBQUcsQ0FBQyxDQUFDO0FBQUEsWUFDM0QsQ0FBQyxDQUFFLEdBQUcsR0FBRyxHQUFFLEVBQUUsR0FBRyxDQUFDLElBQUcsSUFBRyxJQUFHLEVBQUUsR0FBRyxDQUFDLElBQUcsSUFBRyxJQUFHLEVBQUUsR0FBRyxDQUFFLEdBQUcsR0FBRSxJQUFJLENBQUMsQ0FBQztBQUFBLFlBQzNELENBQUMsQ0FBQyxJQUFHLElBQUcsSUFBRyxFQUFFLEdBQUcsQ0FBQyxJQUFHLElBQUcsSUFBRyxFQUFFLEdBQUcsQ0FBQyxJQUFHLElBQUcsSUFBRyxFQUFFLEdBQUcsQ0FBQyxJQUFHLElBQUcsSUFBRyxFQUFFLENBQUM7QUFBQTtBQUFBLFVBQzVEO0FBQUE7QUFBQSxVQUlBLEtBQUssV0FBVyxTQUFVLEtBQUssVUFBVTtBQUN4QyxnQkFBSSxRQUFNLENBQUMsR0FBRyxRQUFNLEdBQUcsT0FBSyxHQUFHLEtBQUcsR0FBRyxLQUFHLEdBQUcsSUFBSSxJQUFJLENBQUMsRUFBRSxRQUFRLElBQUksSUFBSSxRQUNyRSxNQUFJLEdBQUcsZUFBYSxNQUFNLFdBQVMsT0FBTztBQUUzQyxxQkFBUSxJQUFFLEdBQUcsSUFBRSxHQUFHLEtBQUk7QUFDckIsdUJBQVEsSUFBRSxHQUFHLElBQUUsR0FBRyxLQUFJO0FBQ3JCLG9CQUFLLElBQUksQ0FBQyxFQUFFLENBQUMsS0FBSyxLQUFRLElBQUksQ0FBQyxFQUFFLENBQUMsS0FBSyxJQUFLO0FBRzNDLHVCQUFLO0FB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O0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFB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QVEsS0FBSztBQUNuRztBQUFBLFFBQ0Y7QUFFQSxZQUFJLFFBQVEsU0FBUyxtQkFBbUI7QUFDdEMscUJBQVcsV0FBVztBQUN0QixvQkFBVSxRQUFRLE9BQU87QUFDekI7QUFBQSxRQUNGO0FBRUEsMEJBQWtCLE9BQU8sRUFBRSxNQUFNLENBQUMsVUFBVTtBQUMxQyxxQkFBVyxXQUFXO0FBQ3RCLGdCQUFNLFNBQVMsaUJBQWlCLFFBQVEsTUFBTSxVQUFVO0FBQ3hELG9CQUFVLE1BQU07QUFBQSxRQUNsQixDQUFDO0FBQUEsTUFDSDtBQUVBLGlCQUFXLGlCQUFpQixTQUFTLG9CQUFvQjtBQUN6RCxrQkFBWSxpQkFBaUIsU0FBUyxNQUFNO0FBQzFDLHNCQUFjLFVBQVU7QUFDeEIsd0JBQWdCLFVBQVU7QUFDMUIsdUJBQWUsVUFBVTtBQUN6Qix5QkFBaUIsVUFBVTtBQUMzQixrQkFBVSxRQUFRO0FBQ2xCLHFCQUFhLFFBQVE7QUFDckIsdUJBQWUsUUFBUTtBQUN2QixvQkFBWSxRQUFRO0FBQ3BCLHdCQUFnQixRQUFRO0FBQ3hCLG1CQUFXLFFBQVE7QUFDbkIsd0JBQWdCLFVBQVU7QUFDMUIsdUJBQWUsVUFBVTtBQUN6QixzQkFBYyxRQUFRO0FBQ3RCLHNCQUFjLFFBQVE7QUFDdEIsWUFBSSxVQUFVO0FBQ1osNEJBQWtCO0FBQUEsUUFDcEI7QUFBQSxNQUNGLENBQUM7QUFDRCxrQkFBWSxpQkFBaUIsU0FBUyxpQkFBaUI7QUFDdkQsbUJBQWEsaUJBQWlCLFNBQVMsU0FBUztBQUVoRCxpQkFBVyxTQUFTO0FBQUEsUUFDbEI7QUFBQSxRQUNBO0FBQUEsUUFDQTtBQUFBLFFBQ0E7QUFBQSxRQUNBO0FBQUEsUUFDQTtBQUFBLFFBQ0E7QUFBQSxRQUNBO0FBQUEsUUFDQTtBQUFBLFFBQ0E7QUFBQSxRQUNBO0FBQUEsUUFDQTtBQUFBLFFBQ0E7QUFBQSxRQUNBO0FBQUEsTUFDRixHQUFHO0FBQ0QsY0FBTSxpQkFBaUIsU0FBUyxNQUFNO0FBQ3BDLGNBQUksVUFBVTtBQUNaLDhCQUFrQjtBQUFBLFVBQ3BCO0FBQUEsUUFDRixDQUFDO0FBQUEsTUFDSDtBQUVBLDJCQUFxQjtBQUFBO0FBQUE7IiwKICAibmFtZXMiOiBbInNpZ24iLCAic2lnbiIsICJqIiwgInBhdGgiLCAiaSIsICJuIiwgImN0ciIsICJkaXIiLCAiZHgiLCAiZHkiLCAiY29udmMiLCAiYXJlYWMiLCAibSIsICJjdXJ2ZSIsICJwMCIsICJhcmVhIiwgInQiLCAicyIsICJwdCIsICJkIiwgImQyIiwgImJlemllciIsICJJbWFnZVRyYWNlciJdCn0K
