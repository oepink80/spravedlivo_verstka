import { src, dest, watch, series, parallel } from 'gulp';
import { deleteAsync } from 'del';
import pug from 'gulp-pug';
import gulpSass from 'gulp-sass';
import * as dartSass from 'sass';
import postcss from 'gulp-postcss';
import autoprefixer from 'autoprefixer';
import sortMediaQueries from 'postcss-sort-media-queries';
import sourcemaps from 'gulp-sourcemaps';
import plumber from 'gulp-plumber';
import gulpEsbuild from 'gulp-esbuild';
import svgSprite from 'gulp-svg-sprite';
import browserSyncLib from 'browser-sync';

const sass = gulpSass(dartSass);
const browserSync = browserSyncLib.create();
const isProduction = process.env.NODE_ENV === 'production';

const paths = {
  pug: { watch: 'src/pug/**/*.pug', entry: 'src/pug/pages/*.pug', dest: 'dist' },
  scss: { watch: 'src/scss/**/*.scss', entry: 'src/scss/main.scss', dest: 'dist/css' },
  js: { watch: 'src/js/**/*.js', entry: 'src/js/main.js', dest: 'dist/js' },
  icons: { watch: 'src/icons/**/*.svg', dest: 'dist/img' },
  img: { watch: 'src/img/**/*.{png,jpg,jpeg,webp,svg,gif,ico}', dest: 'dist/img' },
  fonts: { watch: 'src/fonts/**/*.{woff2,woff,ttf}', dest: 'dist/fonts' },
};

export const clean = () => deleteAsync(['dist']);

export const html = () =>
  src(paths.pug.entry)
    .pipe(plumber())
    .pipe(pug({ pretty: !isProduction }))
    .pipe(dest(paths.pug.dest))
    .pipe(browserSync.stream());

export const styles = () =>
  src(paths.scss.entry)
    .pipe(plumber())
    .pipe(sourcemaps.init())
    .pipe(sass.sync({ loadPaths: ['node_modules'], style: isProduction ? 'compressed' : 'expanded' }))
    .pipe(postcss([sortMediaQueries(), autoprefixer()]))
    .pipe(sourcemaps.write('.'))
    .pipe(dest(paths.scss.dest))
    .pipe(browserSync.stream());

export const scripts = () =>
  src(paths.js.entry)
    .pipe(plumber())
    .pipe(
      gulpEsbuild({
        outfile: 'main.js',
        bundle: true,
        format: 'iife',
        target: 'es2019',
        minify: isProduction,
        sourcemap: !isProduction,
      })
    )
    .pipe(dest(paths.js.dest))
    .pipe(browserSync.stream());

export const icons = () =>
  src(paths.icons.watch, { encoding: false })
    .pipe(plumber())
    .pipe(
      svgSprite({
        mode: { symbol: { sprite: '../sprite.svg' } },
        shape: { transform: [{ svgo: { plugins: [{ name: 'removeAttrs', params: { attrs: '(fill|stroke)' } }] } }] },
      })
    )
    .pipe(dest(paths.icons.dest));

export const images = () => src(paths.img.watch, { encoding: false, allowEmpty: true }).pipe(dest(paths.img.dest));

export const fonts = () => src(paths.fonts.watch, { encoding: false, allowEmpty: true }).pipe(dest(paths.fonts.dest));

export const serve = () => {
  browserSync.init({ server: { baseDir: 'dist' }, notify: false, open: false, port: 3000 });
  watch(paths.pug.watch, html);
  watch(paths.scss.watch, styles);
  watch(paths.js.watch, scripts);
  watch(paths.icons.watch, icons);
  watch(paths.img.watch, images);
  watch(paths.fonts.watch, fonts);
};

export const build = series(clean, parallel(html, styles, scripts, icons, images, fonts));

export default series(build, serve);
