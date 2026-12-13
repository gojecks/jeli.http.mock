/**
 * logger Instance
 */
class Logger {
    static logLevels = {
        DEBUG: 4,
        LOG: 3,
        INFO: 2,
        WARN: 1,
        ERROR: 0
    };

    /**
     * 
     * @param {*} mockOptions 
     * @param {*} args 
     * @param {*} level 
     * @returns 
     */
    static _log(mockOptions, args, level) {
        var loggerLevel = 2;
        var logLevelMethods = ['error', 'warn', 'info', 'log', 'debug'];
        if (mockOptions && typeof mockOptions.logging !== 'undefined') {
            loggerLevel = mockOptions.logging;
        }
        level = (level === 0) ? level : (level || Logger.logLevels.LOG);
        args = (args.splice) ? args : [args];

        // Is logging turned off for this mock or mockjax as a whole?
        // Or is this log message above the desired log level?
        if (loggerLevel === false || loggerLevel < level) {
            return;
        }

        if (mockOptions.log) {
            return mockOptions.log(args[1] || args[0]);
        } else if (mockOptions.logger && mockOptions.logger[logLevelMethods[level]]) {
            return mockOptions.logger[logLevelMethods[level]].apply(mockOptions.logger, args);
        }
    }

    /**
     * Convenience method for logging a DEBUG level message
     * @param  {Object} m  The mock handler in question
     * @param  {Array|String|Object} a  The items to log
     * @return {?}  Will return whatever the $.mockjaxSettings.logger method for this level would return (generally 'undefined')
     */
    static debug(m, a) { 
        return this._log(m, a, Logger.logLevels.DEBUG); 
    }

    /**
     * @see logger.debug
     */
    static log(m, a) { 
        return this._log(m, a, Logger.logLevels.LOG); 
    }

    /**
     * @see logger.debug
     */
    static info(m, a) { 
        return this._log(m, a, Logger.logLevels.INFO); 
    }

    /**
     * @see logger.debug
     */
    static warn(m, a) { 
        return this._log(m, a, Logger.logLevels.WARN); 
    }

    /**
     * @see logger.debug
     */
    static error(m, a) { 
        return this._log(m, a, Logger.logLevels.ERROR); 
    }
}
    