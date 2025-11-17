// http methods and status codes
/* 
HTTP METHODS 
HTTP methods tell the server what action the client want to perform.

1.GET
. used to fetch data
. no body
. safe & idempotent
example : get a list of users

2.POST
. used to create something
. sends data in body
example : register a new user

3.PUT
. used to replace/update full record
. idempotent (same request = same result)
example : update entire user data

4. PATCH
. used to update partially
. Modify only selected fields
examples : update only user`s name

5.DELETE
. remove a resource
example : delete user by id


//                                    STATUS CODE
common HTTP status codes

1xx - informational
. 100 continue -> server ready for request body
. 101 switching protocol -> upgrading to websocket


2xx - success
. 200 OK -> request successful
. 201 created -> new resources created (POST)
. 202 accepted -> processing but not completed
. 204 no content -> success but no response body


3xx - redierection
. 301 Moved permenantly -=> New URL
. 302 found(temporary redirect)
. 304 not modified -> use catch content


4xx - client errors
. 400 Bad requests -> wrong input/body
. 401 unauthirized -> no/ invslid token
. 403 forbidden -> you are not allowed
. 404 not found -> resources not found
. 405 method not allowed -> wrong http method
. 429 too many reqest -> rate limit exceeded



 5. 5xx - Server Errors
 .500 Internal Server Error -> Something crashed
 .501 Not implemented -> Method not supported
    - 502 Bad Gateway -> Server upstream failed
    - 503 Service Unavailable -> Server down/overloaded
    - 504 Gateway Timedout -> Upstream took too long */

import axios from "axios";

    async function apiCall() {
        try {
            let response = await axios.get("https://ai.suhail.app");
            console.log(response.data);
        } catch (error) {
            console.log(error);
        }
        
    }

    apiCall();