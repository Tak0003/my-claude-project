# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## プロジェクト概要

このリポジトリは Claude Code を devcontainer 上で使うためのスターターテンプレートです。
現在はアプリケーションコードが存在しません。プロジェクトの目的に応じてコードを追加してください。

## 開発環境

- **コンテナ**: Node.js 22 ベース (`node:22`)
- **Claude Code**: `@anthropic-ai/claude-code` がグローバルインストール済み
- **GitHub CLI**: devcontainer feature として組み込み済み
- **認証情報の永続化**: `/root/.claude` は Docker volume (`claude-creds`) にマウントされており、コンテナを再作成しても Claude の認証情報が保持されます

## 注意事項

- `.claude/settings.local.json`、`.credentials.json`、`.env` は `.gitignore` で除外済みのため、コミットしないよう注意してください。
