% Gerir servidor
startServer(5265) :-
    http_server(http_dispatch, [port(5265)]),
    asserta(port(5265)).

stopServer:-
    retract(port(Port)),
    http_stop_server(Port,_).

% Libraries
:- use_module(library(http/thread_httpd)).
:- use_module(library(http/http_dispatch)).
:- use_module(library(http/http_unix_daemon)).
:- use_module(library(http/http_parameters)).
:- use_module(library(http/http_open)).
:- use_module(library(http/http_client)).
:- use_module(library(http/http_cors)).

% JSON Libraries
:- use_module(library(http/json_convert)).
:- use_module(library(http/json)).
:- use_module(library(http/http_json)).


%Cors
:- set_setting(http:cors, [*]).

% Server fact
:- dynamic server/1.

:- http_get('http://localhost:5265/api/staff', Reply, [json_object(dict)]),
                       writeln(Reply).