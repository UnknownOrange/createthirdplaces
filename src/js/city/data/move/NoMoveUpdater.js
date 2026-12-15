class NoMoveUpdater {
  getUpdatesPerSecond() {
    return 1;
  }

	isFinished() {
		return false;
	}
  update() {}
}

export const NO_MOVE_UPDATER = new NoMoveUpdater();
