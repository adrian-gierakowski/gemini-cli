import type { CommandModule } from 'yargs';
import { clearCachedCredentialFile } from '@google/gemini-cli-core';
import { SettingScope, loadSettings } from '../../config/settings.js';
import { initializeOutputListenersAndFlush } from '../../gemini.js';

export const logoutCommand: CommandModule = {
  command: 'logout',
  describe: 'Log out from Gemini CLI',
  handler: async () => {
    initializeOutputListenersAndFlush();
    try {
      await clearCachedCredentialFile();
      const settings = await loadSettings();
      settings.setValue(
        SettingScope.User,
        'security.auth.selectedType',
        undefined,
      );
      process.stdout.write('Successfully logged out.\n');
      process.exit(0);
    } catch (e) {
      process.stderr.write(`Failed to log out: ${e}\n`);
      process.exit(1);
    }
  },
};
