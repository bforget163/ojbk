# Change Log

All notable changes to the "ojbk" extension will be documented in this file.

Check [Keep a Changelog](http://keepachangelog.com/) for recommendations on how to structure this file.

## [Unreleased]

- Initial release
- Bind the keyword/section grammar directly to the built-in `plaintext` language
  instead of registering a custom `txt` language, so `.txt` files and untitled
  documents (including saved ones) are highlighted without changing their
  language mode.