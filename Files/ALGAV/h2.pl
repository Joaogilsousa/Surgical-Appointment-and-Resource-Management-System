:- dynamic availability/3.
:- dynamic agenda_staff/3.
:- dynamic agenda_staff1/3.
:-dynamic agenda_operation_room/3.
:-dynamic agenda_operation_room1/3.

% base de conhecimento
agenda_staff(d001,20241028,[(720,790,m01),(1080,1140,c01)]).
agenda_staff(d002,20241028,[(850,900,m02),(901,960,m02),(1380,1440,c02)]).
agenda_staff(d003,20241028,[(720,790,m01),(910,980,m02)]).
agenda_staff(d004,20241028,[(850,900,m02),(940,980,c04)]).

timetable(d001,20241028,(480,1200)).
timetable(d002,20241028,(500,1440)).
timetable(d003,20241028,(520,1320)).
timetable(d004,20241028,(620,1020)).

staff(d001,doctor,orthopaedist,[so2,so3,so4]).
staff(d002,doctor,orthopaedist,[so2,so3,so4]).
staff(d003,doctor,orthopaedist,[so2,so3,so4]).
staff(d004,doctor,orthopaedist,[so2,so3,so4]).

%surgery(SurgeryType,TAnesthesia,TSurgery,TCleaning).
surgery(so2,45,60,45).
surgery(so3,45,90,45).
surgery(so4,45,75,45).

surgery_id(so100001,so2).
surgery_id(so100002,so3).
surgery_id(so100003,so4).
surgery_id(so100004,so2).
surgery_id(so100005,so4).
surgery_id(so100006,so2).
surgery_id(so100007,so3).
surgery_id(so100008,so2).
surgery_id(so100009,so2).
surgery_id(so100010,so2).
%surgery_id(so100011,so4).
%surgery_id(so100012,so2).
%surgery_id(so100013,so2).

assignment_surgery(so100001,d001).
assignment_surgery(so100002,d002).
assignment_surgery(so100003,d003).
assignment_surgery(so100004,d001).
%assignment_surgery(so100004,d002).
assignment_surgery(so100005,d002).
%assignment_surgery(so100005,d003).
assignment_surgery(so100006,d001).
assignment_surgery(so100007,d003).
assignment_surgery(so100008,d004).
%assignment_surgery(so100008,d003).
assignment_surgery(so100009,d002).
%assignment_surgery(so100009,d004).
assignment_surgery(so100010,d003).
%assignment_surgery(so100011,d001).
%assignment_surgery(so100012,d001).
%assignment_surgery(so100013,d004).

agenda_operation_room(or1,20241028,[(490,579,so100000),(1000,1059,so099999)]).
%agenda_operation_room(or2,20241028,[(560,610,so100009)]).
%agenda_operation_room(or3,20241028,[]).
%agenda_operation_room(or4,20241028,[(0,1440,man100001)]).

% Métodos disponiblizados nas TPs

% Minutos de um dia inteiro
free_agenda0([],[(0,1440)]).
% Se o primeiro intervalo começa em 0, então é chamada a free_agenda1 para tratar do resto da lista
free_agenda0([(0,Tfin,_)|LT],LT1):-!,free_agenda1([(0,Tfin,_)|LT],LT1).
% Se o primeiro intervalo não começa em 0, então é adicionado um intervalo de tempo livre entre 0 e o início do primeiro intervalo
free_agenda0([(Tin,Tfin,_)|LT],[(0,T1)|LT1]):- T1 is Tin-1,
% Chama a free_agenda1 para tratar do resto da lista
    free_agenda1([(Tin,Tfin,_)|LT],LT1).

% Se só existir um intervalo de tempo livre e o seu tempo final não for 1440, então é adicionado um intervalo de tempo livre entre o fim do intervalo e o fim do dia
free_agenda1([(_,Tfin,_)],[(T1,1440)]):-Tfin\==1440,!,T1 is Tfin+1.
% Se o seu tempo final for 1440, então não é necessário adicionar mais nenhum intervalo
free_agenda1([(_,_,_)],[]).
% Se o tempo final do primeiro intervalo for igual ao tempo inicial do segundo intervalo, não é necessário adicionar um intervalo de tempo livre
free_agenda1([(_,T,_),(T1,Tfin2,_)|LT],LT1):-Tx is T+1,T1==Tx,!,
    free_agenda1([(T1,Tfin2,_)|LT],LT1).
% Se o tempo final do primeiro intervalo for diferente do tempo inicial do segundo intervalo, então é adicionado um intervalo de tempo livre entre o fim do primeiro intervalo e o início do segundo intervalo
free_agenda1([(_,Tfin1,_),(Tin2,Tfin2,_)|LT],[(T1,T2)|LT1]):-T1 is Tfin1+1,T2 is Tin2-1,
    free_agenda1([(Tin2,Tfin2,_)|LT],LT1).


adapt_timetable(D,Date,LFA,LFA2):-timetable(D,Date,(InTime,FinTime)),treatin(InTime,LFA,LFA1),treatfin(FinTime,LFA1,LFA2).

% Se o tempo de início for menor ou igual ao tempo de início do primeiro intervalo de tempo livre, então não é necessário ajustar
treatin(InTime,[(In,Fin)|LFA],[(In,Fin)|LFA]):-InTime=<In,!.
% Se o tempo de início for maior que o tempo de fim do primeiro intervalo de tempo livre, é saltado para o próximo intervalo
treatin(InTime,[(_,Fin)|LFA],LFA1):-InTime>Fin,!,treatin(InTime,LFA,LFA1).
% Se o tempo de início for maior ou igual ao tempo de início do primeiro intervalo de tempo livre e menor que o tempo de fim, então é ajustado o tempo de início do intervalo
treatin(InTime,[(_,Fin)|LFA],[(InTime,Fin)|LFA]).
% Lista de intervalos de tempo livre vazia
treatin(_,[],[]).


% Se o tempo de fim for maior ou igual ao tempo de fim do último intervalo de tempo livre, então não é necessário ajustar e salta para o próximo intervalo
treatfin(FinTime,[(In,Fin)|LFA],[(In,Fin)|LFA1]):-FinTime>=Fin,!,treatfin(FinTime,LFA,LFA1).
% Se o tempo de fim for menor que o tempo de início do primeiro intervalo, remove todos os intervalos de tempo livre
treatfin(FinTime,[(In,_)|_],[]):-FinTime=<In,!.
% Se o tempo de fim estiver dentro do intervalo, então é ajustado o tempo de fim do intervalo
treatfin(FinTime,[(In,_)|_],[(In,FinTime)]).
% Lista de intervalos de tempo livre vazia
treatfin(_,[],[]).


% Se só existir uma pessoa na lista, então a sua agenda é a interseção
intersect_all_agendas([Name],Date,LA):-!,availability(Name,Date,LA).
% Se existirem mais do que uma pessoa na lista, então é chamada a intersect_2_agendas para calcular a interseção de duas agendas
intersect_all_agendas([Name|LNames],Date,LI):-
    availability(Name,Date,LA),
    intersect_all_agendas(LNames,Date,LI1),
    intersect_2_agendas(LA,LI1,LI).

% Se a primeira lista de intervalos de tempo livre estiver vazia, então a interseção é vazia
intersect_2_agendas([],_,[]).
% Calcula a interseção entre o intervalo D e a segunda agenda
intersect_2_agendas([D|LD],LA,LIT):-	intersect_availability(D,LA,LI,LA1),
					intersect_2_agendas(LD,LA1,LID),
					append(LI,LID,LIT).

% Se a agenda estiver vazia, então a interseção é vazia
intersect_availability((_,_),[],[],[]).
% Se o fim do intervalo D for menor que o início do primeiro intervalo da segunda agenda, então não existe interseção
intersect_availability((_,Fim),[(Ini1,Fim1)|LD],[],[(Ini1,Fim1)|LD]):-
		Fim<Ini1,!.
% Se o início do intervalo D for maior que o fim do primeiro intervalo da segunda agenda, então não existe interseção
intersect_availability((Ini,Fim),[(_,Fim1)|LD],LI,LA):-
		Ini>Fim1,!,
		intersect_availability((Ini,Fim),LD,LI,LA).
% Se o intervalo D estiver contido no primeiro intervalo da segunda agenda, então é calculada a interseção
intersect_availability((Ini,Fim),[(Ini1,Fim1)|LD],[(Imax,Fmin)],[(Fim,Fim1)|LD]):-
		Fim1>Fim,!,
		min_max(Ini,Ini1,_,Imax),
		min_max(Fim,Fim1,Fmin,_).
% Se o intervalo D estiver contido no primeiro intervalo da segunda agenda, então é calculada a interseção
intersect_availability((Ini,Fim),[(Ini1,Fim1)|LD],[(Imax,Fmin)|LI],LA):-
		Fim>=Fim1,!,
		min_max(Ini,Ini1,_,Imax),
		min_max(Fim,Fim1,Fmin,_),
		% Chama a intersect_availability para calcular a interseção do intervalo D com o resto da segunda agenda
		intersect_availability((Fim1,Fim),LD,LI,LA).

% Se I for menor que I1, então o mínimo é I e o máximo é I1
min_max(I,I1,I,I1):- I<I1,!.
% Senão, o mínimo é I1 e o máximo é I
min_max(I,I1,I1,I).


main0(Date) :-
    % Guarda o tempo de início da execução
    get_time(InitExecTime),
    % Obtem todas as cirurgias já definidas
    findall((Start, End, SurgeryID), get_defined_surgeries(Date, Start, End, SurgeryID), PreScheduledSurgeries),
    % Obter todas as cirurgias agendadas dinamicamente
    findall(SurgeryID, surgery_id(SurgeryID, _), Surgeries),
    % Processa as cirurgias através de um predicado recursivo
    main_1_Rec(Surgeries, Date, PreScheduledSurgeries, FinalScheduledSurgeries),
    % Guarda o tempo de fim da execução
    get_time(FinalExecTime),
    % Calcula e exibe a duração
    ExecutionTime is FinalExecTime - InitExecTime,
    nl, write('Execution time: '), write(ExecutionTime), write('s'), nl,
    % Exibe a sequência final de cirurgias agendadas
    nl, write('Scheduled surgeries: '), nl,
    write(FinalScheduledSurgeries), nl.

% Predicado recursivo para processar cada cirurgia e juntar com as pré-agendadas
main_1_Rec([], _, PreScheduledSurgeries, PreScheduledSurgeries) :-
    write('All surgeries have been scheduled!'), nl, nl, !.

main_1_Rec([SurgeryID|RemainingSurgeries], Date, PreScheduledSurgeries, FinalScheduledSurgeries) :-
    (   find_first_available_surgery(Date, SurgeryID, StartTime, EndTime, Room, Doctor) ->
        % Atualiza a agenda do médico
        insert_agenda_doctor((StartTime, EndTime, SurgeryID), Date, Doctor),
        % Atualiza a agenda da sala de operação
        insert_agenda_or((StartTime, EndTime, SurgeryID), Date, Room),
        % Insere na lista de cirurgias agendadas mantendo a ordem
        insert_sorted_surgeries((StartTime, EndTime, SurgeryID), PreScheduledSurgeries, UpdatedScheduledSurgeries),
        % Exibe a cirurgia agendada
        write('Surgery successfully scheduled: '), nl,
        write((StartTime, EndTime, SurgeryID)), nl,
        write('Room = '), nl,
        write(Room), nl
    ;
        % Se não puder agendar a cirurgia
        write('Surgery unable to schedule: '), write(SurgeryID), nl,
        UpdatedScheduledSurgeries = PreScheduledSurgeries % Nenhuma mudança
    ),
    % Processa as cirurgias restantes
    main_1_Rec(RemainingSurgeries, Date, UpdatedScheduledSurgeries, FinalScheduledSurgeries).


% Guarda as cirurgias já definidas na base de conhecimento (agenda das salas)
get_defined_surgeries(Date, Start, End, SurgeryID) :-
    agenda_operation_room(Room, Date, RoomAgenda),
    member((Start, End, SurgeryID), RoomAgenda).


% Insere uma cirurgia agendada em uma lista, mantendo-a ordenada por horário de início
insert_sorted_surgeries(Surgery, [], [Surgery]).
insert_sorted_surgeries((StartTime, EndTime, SurgeryID), [(S1, E1, S2)|Rest], [(StartTime, EndTime, SurgeryID), (S1, E1, S2)|Rest]) :-
    StartTime =< S1, !.
insert_sorted_surgeries(Surgery, [Head|Rest], [Head|UpdatedRest]) :-
    insert_sorted_surgeries(Surgery, Rest, UpdatedRest).


% Encontra o primeiro intervalo de tempo disponível para uma cirurgia considerando todas as salas
find_first_available_surgery(Date, SurgeryID, StartTime, EndTime, Room, Doctor) :-
    % Obtém o tipo e a duração da cirurgia
    surgery_id(SurgeryID, SurgeryType),
    surgery(SurgeryType, _, TSurgery, _),
    TotalTime is TSurgery,
    % Procura médicos atribuídos a esta cirurgia
    findall(Doctor, assignment_surgery(SurgeryID, Doctor), Doctors),
    Doctors \= [], % Garante que há médicos atribuídos
    % Procura salas disponíveis
    findall(Room, agenda_operation_room(Room, Date, _), Rooms),
    % Ordena as salas pela sua disponibilidade
    sort_rooms_by_availability(Rooms, Date, SortedRooms),
    member(Room, SortedRooms),
    agenda_operation_room(Room, Date, RoomAgenda),
    free_agenda0(RoomAgenda, RoomFreeSlots),
    % Itera sobre os médicos atribuídos
    member(Doctor, Doctors),
    % Obtém o horário do médico
    agenda_staff(Doctor, Date, Agenda),
    free_agenda0(Agenda, FreeAgenda),
    adapt_timetable(Doctor, Date, FreeAgenda, FreeSlots),
    % Intersecta a disponibilidade do médico e da sala
    intersect_2_agendas(FreeSlots, RoomFreeSlots, ResultingFreeSlots),
    % Encontra o primeiro intervalo de tempo disponível
    member((Start, End), ResultingFreeSlots),
    End - Start >= TotalTime,
    StartTime = Start,
    EndTime is StartTime + TotalTime,
    % Confirma e agenda a cirurgia
    assertz(surgery_scheduled(SurgeryID, Date, StartTime, EndTime, Room, Doctor)),
    !.


% Predicado auxiliar para ordenar salas pela sua disponibilidade
sort_rooms_by_availability(Rooms, Date, SortedRooms) :-
    % Mapeia a lista de salas para obter o tempo livre de cada uma
    maplist(get_room_free_time(Date), Rooms, RoomFreeTimes),
    % Ordena os tempos livres das salas
    keysort(RoomFreeTimes, SortedRoomFreeTimes),
    % Extrai a lista de salas (SortedRooms) da lista de pares chave-valor (SortedRoomFreeTimes),
    % Onde cada par consiste no tempo livre total de uma sala e na própria sala.
    pairs_values(SortedRoomFreeTimes, SortedRooms).

% Predicado auxiliar para obter o tempo total livre de uma sala
get_room_free_time(Date, Room, FreeTime-Room) :-
    % Obtém a agenda da sala para a data especificada
    agenda_operation_room(Room, Date, RoomAgenda),
    % Calcula a agenda livre inicial da sala
    free_agenda0(RoomAgenda, RoomFreeSlots),
    % Calcula o tempo total livre a partir dos intervalos livres
    total_free_time(RoomFreeSlots, FreeTime).

% Predicado auxiliar para calcular o tempo total livre a partir de uma lista de intervalos livres
total_free_time(FreeSlots, TotalFreeTime) :-
    % Aplica a função slot_duration a cada intervalo livre para obter suas durações
    maplist(slot_duration, FreeSlots, Durations),
    % Soma todas as durações para obter o tempo total livre
    sum_list(Durations, TotalFreeTime).

% Predicado auxiliar para calcular a duração de um intervalo de tempo
slot_duration((Start, End), Duration) :-
    Duration is End - Start.

% Insere uma cirurgia na agenda de um médico mantendo a ordem
insert_agenda_doctor((Start, End, SurgeryID), Date, Doctor) :-
    % Recupera a agenda atual do médico
    retract(agenda_staff(Doctor, Date, Agenda)),
    % Insere a nova cirurgia na agenda
    insert_agenda((Start, End, SurgeryID), Agenda, NewAgenda),
    % Atualiza a agenda com a nova cirurgia incluída
    assertz(agenda_staff(Doctor, Date, NewAgenda)).

% Insere uma cirurgia na agenda de uma sala de operação mantendo a ordem
insert_agenda_or((Start, End, SurgeryID), Date, Room) :-
    % Recupera a agenda atual da sala de operação
    retract(agenda_operation_room(Room, Date, Agenda)),
    % Insere a nova cirurgia na agenda
    insert_agenda((Start, End, SurgeryID), Agenda, NewAgenda),
    % Atualiza a agenda com a nova cirurgia incluída
    assertz(agenda_operation_room(Room, Date, NewAgenda)).


% Predicado auxiliar para inserir uma entrada na agenda em ordem
insert_agenda((Start, End, SurgeryID), [], [(Start, End, SurgeryID)]).
insert_agenda((Start, End, SurgeryID), [(ExistingStart, ExistingEnd, ExistingID)|Rest],
              [(Start, End, SurgeryID), (ExistingStart, ExistingEnd, ExistingID)|Rest]) :-
    End < ExistingStart, !. % Insere antes da primeira entrada não sobreposta
insert_agenda((Start, End, SurgeryID), [(ExistingStart, ExistingEnd, ExistingID)|Rest],
              [(ExistingStart, ExistingEnd, ExistingID)|UpdatedRest]) :-
    insert_agenda((Start, End, SurgeryID), Rest, UpdatedRest).

