/**
 *
 * @param {*} requestController
 * @param {*} request
 * @param {*} _api
 */
function jClientXHR(requestController, request, _api) {
        /**
     *
     * @param {*} _parent
     */
        function RequestResponder(_parent) {
            /**
             * @return object
             */
            this.req = {
                getParam: function () {
                    var params = (request.body || request.data || {});
                    if (_api._.paramsMapping.length) {
                        _api._.regexp.exec(request.url.split("?")[0]).splice(1)
                            .forEach(function (val, prop) {
                                var isNumber = parseInt(val);
                                params[_api._.paramsMapping[prop]] = !isNaN(isNumber) ? isNumber : val;
                            });
                    }
                    /**
                     * get query from URL
                     */
                    var queryParam = request.url.split("?")[1];
                    if (queryParam) {
                        queryParam = queryParam.split(/[&]/);
                        queryParam.forEach(function (query) {
                            if (query) {
                                query = query.split("=");
                                var isNumber = parseInt(query[1]);
                                params[query[0]] = !isNaN(isNumber) ? isNumber : query[1];
                            }
                        });
                    }
    
    
                    return params;
                },
                getHeaders: function () {
                    return request.headers;
                },
                getResponseText: function () {
                    return _api.response.text;
                }
            };
    
            /**
             * Response Object
             */
            this.res = {
                status: function (status) {
                    _parent.status = status || 200;
                    return this;
                },
                headers: function (header, value) {
                    _api.response.headers[header] = value;
                },
                responseText: function (responseText) {
                    _parent.responseText = responseText;
    
                    return this;
                },
                exit: function () {
                    _parent.readyState = 4;
                    _parent.onLoad();
                }
            };
        };
    return {
        status: 0,
        statusText: 'OK',
        readyState: 1,
        open: function () { },
        send: function () {
            requestController.call(requestController, new RequestResponder(this));
        },
        abort: function () {
            clearTimeout(this.responseTimer);
        },
        onLoad: null,
        setRequestHeader: function (header, value) {
            request.headers[header] = value;
        },
        getResponseHeader: function (header) {
            // 'Last-modified', 'Etag'
            if (_api.response.headers && _api.response.headers[header]) {
                // Return arbitrary headers
                return _api.response.headers[header];
            } else if (header.toLowerCase() === 'last-modified') {
                return _api.response.lastModified || (new Date()).toString();
            } else if (header.toLowerCase() === 'etag') {
                return _api.response.etag || '';
            } else if (header.toLowerCase() === 'content-type') {
                return _api.response.contentType || 'text/plain';
            }
        },
        getAllResponseHeaders: function () {
            var headers = '';
            if (_api.response.headers.contentType) {
                _api.response.headers['Content-Type'] = _api.response.headers.contentType;
            }

            for (var key in _api.response.headers) {
                headers += key + ': ' + _api.response.headers[key] + '\n';
            }
            return headers;
        }
    };
}