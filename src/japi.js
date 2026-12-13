/**
 * HTTP MOCK
 * @class HTTPMOCK
 */

class JHTTPAPI {
    /**
     * @method generateRegExp
     * @param {*} url
     *
     * this method generates a regExp based on user defined API
     * eg /api/users/:userID
     */
    static generateRegExp(url) {
        var replacer = "\/(\\w+)", paramsMapping = [];
        url = url.replace(/([\/]|)([:]|)+(\w+)/g, function (match) {
            if (match.indexOf(":") > -1) {
                paramsMapping.push(match.split(":")[1]);
                return replacer;
            }
            return match;
        });

        return ({
            params: {},
            paramsMapping: paramsMapping,
            regexp: new RegExp("(?:" + url.split("?")[0] + ")$")
        });
    }

    /**
     *
     * @param {*} str
     * @return str
     */
    static lower(str) {
        return (str || '').toLocaleLowerCase();
    }

    /**
     *
     * @param {*} options
     */
    static removeByURL(apiList, options) {
        if (options && (!options.url || !options.method)) {
            return;
        }

        const index = _api.find(item => (item.url !== options.url && JHTTPAPI.lower(options.method) !== JHTTPAPI.lower(item.method)));
        if (index > -1){
            apiList.splice(index, 1);
        }
    }

    constructor(logger) {
        this._api = [];
        this._logger = logger;
    }

    /**
     *
     * @param {*} options
     * {
     *  url: STRING,
     *  method: STRING,
     *  response: {
     *      headers:Object,
     *      text:String,
     *      status: Number
     *  },
     *  controller: Function
     */
    set(options) {
        const _error = [];
        const validateAndRegister = (settings) => {
            var error = [];
            /**
             * validate options
             */
            if (!settings.url || !settings.method) {
                error.push("Invalid Api. url and method are required");
            }

            if (this.isExists(settings)) {
                error.push('Api already exists');
            }

            if (!error.length) {
                /**
                 * register the api
                 */
                settings._ = JHTTPAPI.generateRegExp(settings.url);
                /**
                 * if no response was defined
                 * set default response
                 */
                if (!settings.response) {
                    settings.response = {
                        headers: {},
                        text: null,
                        status: 200
                    };
                }

                this._api.push(settings);
            }

            _error.push.apply(_error, error);
        }

        /**
         * check if option is an ARRAY
         */
        if (typeof options === "object" && options.length) {
            [].forEach.call(options, validateAndRegister);
        } else {
            validateAndRegister(options);
        }



        if (_error.length) {
            this._logger.error(null, _error);
        }


        return this;
    }

    /**
     *
     * @param {*} api
     * Match the requested Api against stored APIS
     * using regExp
     */
    get(api) {
        var found = this._api.find(item => (item._.regexp.test(api.url.split('?')[0]) && JHTTPAPI.lower(item.method) == JHTTPAPI.lower(api.method)));
        return found ? Object.assign({}, found) : null;
    }

    /**
     * Check if an API already exists
     * @param {*} api
     */
    isExists(api) {
        return this._api.some(item => (item.url === api.url.split('?')[0] && JHTTPAPI.lower(api.method) === JHTTPAPI.lower(item.method)));
    }

    /**
     * Remove an Ajax mock from those held in memory. This will prevent any
     * future Ajax request mocking for matched requests.
     * NOTE: Clearing a mock will not prevent the resolution of in progress requests
     *
     * @param {*} option optional
     * {
     *     url: String,
     *     method: String
     * }
     */
    clear(option) {
        if (option && typeof option === 'object') {
            JHTTPAPI.removeByURL(this._api, option);
        } else {
           this._api.length = 0;
        }
    }
}