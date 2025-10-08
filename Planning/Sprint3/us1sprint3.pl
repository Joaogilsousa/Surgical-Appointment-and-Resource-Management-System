:- dynamic availability/3.
:- dynamic agenda_staff/3.
:- dynamic agenda_staff1/3.
:- dynamic agenda_operation_room/3.
:- dynamic agenda_operation_room1/3.
:- dynamic better_sol/5.
:- dynamic calculate_room_occupancy/3.
:- dynamic availability_all_surgeries/5.



agenda_staff(d001,20241028,[(720,790,m01),(1080,1140,c01)]).
agenda_staff(d002,20241028,[(850,900,m02),(901,960,m02),(1380,1440,c02)]).
agenda_staff(d003,20241028,[(720,790,m01),(910,980,m02)]).

timetable(d001,20241028,(480,1200)).
timetable(d002,20241028,(500,1440)).
timetable(d003,20241028,(520,1320)).

% first example
%agenda_staff(d001,20241028,[(720,840,m01),(1080,1200,c01)]).
%agenda_staff(d002,20241028,[(780,900,m02),(901,960,m02),(1080,1440,c02)]).
%agenda_staff(d003,20241028,[(720,840,m01),(900,960,m02)]).

%timetable(d001,20241028,(480,1200)).
%timetable(d002,20241028,(720,1440)).
%timetable(d003,20241028,(600,1320)).


staff(d001,doctor,orthopaedist,[so2,so3,so4]).
staff(d002,doctor,orthopaedist,[so2,so3,so4]).
staff(d003,doctor,orthopaedist,[so2,so3,so4]).

%surgery(SurgeryType,TAnesthesia,TSurgery,TCleaning).

surgery(so2,45,60,45).
surgery(so3,45,90,45).
surgery(so4,45,75,45).

surgery_id(so100001,so2).
surgery_id(so100002,so3).
surgery_id(so100003,so4).
surgery_id(so100004,so2).
surgery_id(so100005,so4).


assignment_surgery(so100001,d001).
assignment_surgery(so100002,d002).
assignment_surgery(so100003,d003).
assignment_surgery(so100004,d001).
assignment_surgery(so100004,d002).
assignment_surgery(so100005,d002).
assignment_surgery(so100005,d003).





agenda_operation_room(or1,20241028,[(520,579,so100000),(1000,1059,so099999)]).
agenda_operation_room(or2,20241028,[(520,579,z2)]).
agenda_operation_room(or3,20241028,[(1200,1259,ss1)]).


free_agenda0([],[(0,1440)]).
free_agenda0([(0,Tfin,_)|LT],LT1):-!,free_agenda1([(0,Tfin,_)|LT],LT1).
free_agenda0([(Tin,Tfin,_)|LT],[(0,T1)|LT1]):- T1 is Tin-1,
    free_agenda1([(Tin,Tfin,_)|LT],LT1).

free_agenda1([(_,Tfin,_)],[(T1,1440)]):-Tfin\==1440,!,T1 is Tfin+1.
free_agenda1([(_,_,_)],[]).
free_agenda1([(_,T,_),(T1,Tfin2,_)|LT],LT1):-Tx is T+1,T1==Tx,!,
    free_agenda1([(T1,Tfin2,_)|LT],LT1).
free_agenda1([(_,Tfin1,_),(Tin2,Tfin2,_)|LT],[(T1,T2)|LT1]):-T1 is Tfin1+1,T2 is Tin2-1,
    free_agenda1([(Tin2,Tfin2,_)|LT],LT1).


adapt_timetable(D,Date,LFA,LFA2):-timetable(D,Date,(InTime,FinTime)),treatin(InTime,LFA,LFA1),treatfin(FinTime,LFA1,LFA2).

treatin(InTime,[(In,Fin)|LFA],[(In,Fin)|LFA]):-InTime=<In,!.
treatin(InTime,[(_,Fin)|LFA],LFA1):-InTime>Fin,!,treatin(InTime,LFA,LFA1).
treatin(InTime,[(_,Fin)|LFA],[(InTime,Fin)|LFA]).
treatin(_,[],[]).

treatfin(FinTime,[(In,Fin)|LFA],[(In,Fin)|LFA1]):-FinTime>=Fin,!,treatfin(FinTime,LFA,LFA1).
treatfin(FinTime,[(In,_)|_],[]):-FinTime=<In,!.
treatfin(FinTime,[(In,_)|_],[(In,FinTime)]).
treatfin(_,[],[]).


intersect_all_agendas([Name],Date,LA):-!,availability(Name,Date,LA).
intersect_all_agendas([Name|LNames],Date,LI):-
    availability(Name,Date,LA),
    intersect_all_agendas(LNames,Date,LI1),
    intersect_2_agendas(LA,LI1,LI).

intersect_2_agendas([],_,[]).
intersect_2_agendas([D|LD],LA,LIT):-	intersect_availability(D,LA,LI,LA1),
					intersect_2_agendas(LD,LA1,LID),
					append(LI,LID,LIT).

intersect_availability((_,_),[],[],[]).

intersect_availability((_,Fim),[(Ini1,Fim1)|LD],[],[(Ini1,Fim1)|LD]):-
		Fim<Ini1,!.

intersect_availability((Ini,Fim),[(_,Fim1)|LD],LI,LA):-
		Ini>Fim1,!,
		intersect_availability((Ini,Fim),LD,LI,LA).

intersect_availability((Ini,Fim),[(Ini1,Fim1)|LD],[(Imax,Fmin)],[(Fim,Fim1)|LD]):-
		Fim1>Fim,!,
		min_max(Ini,Ini1,_,Imax),
		min_max(Fim,Fim1,Fmin,_).

intersect_availability((Ini,Fim),[(Ini1,Fim1)|LD],[(Imax,Fmin)|LI],LA):-
		Fim>=Fim1,!,
		min_max(Ini,Ini1,_,Imax),
		min_max(Fim,Fim1,Fmin,_),
		intersect_availability((Fim1,Fim),LD,LI,LA).


min_max(I,I1,I,I1):- I<I1,!.
min_max(I,I1,I1,I).





schedule_all_surgeries(LOpCode, Room, Day, TFinOp) :-
    % Resetar todas as agendas temporárias
    write('Resetando agendas temporárias...'), nl,
    retractall(agenda_staff1(_, _, _)),
    retractall(agenda_operation_room1(_, _, _)),
    retractall(availability(_, _, _)),
    % Copiar as agendas para agendas temporárias
    findall(_, (agenda_staff(D, Day, Agenda), assertz(agenda_staff1(D, Day, Agenda))), _),
    findall(_, (agenda_operation_room(Or, Day, Agenda), assertz(agenda_operation_room1(Or, Day, Agenda))), _),
    findall(_, 
        (agenda_staff1(D, Day, L), free_agenda0(L, LFA), adapt_timetable(D, Day, LFA, LFA2),
         assertz(availability(D, Day, LFA2))), 
        _),
    % Obter todas as operações a serem agendadas
    % Iniciar agendamento para todas as operações
    availability_all_surgeries(LOpCode, Room, Day, 0, TFinOp), !.

availability_all_surgeries([], _, _, TFinOp, TFinOp) :-
    write('Todas as cirurgias foram agendadas. TFinOp final: '), write(TFinOp), nl.
availability_all_surgeries([OpCode | LOpCode], Room, Day, CurrentTFinOp, TFinOp) :-
    write('Agendando cirurgia OpCode='), write(OpCode), write(' para Room='), write(Room), write(' e Day='), write(Day), nl,
    surgery_id(OpCode, OpType),
    surgery(OpType, TAnesthesia, TSurgery, TCleaning),
    TotalTime is TAnesthesia + TSurgery + TCleaning,
    % Tentar agendar a operação no quarto atual ou em outro
    availability_operation(OpCode, Room, Day, LPossibilities, LDoctors),
    write('Possibilidades de agendamento: '), write(LPossibilities), nl,
    (LPossibilities \= [] ->
        % Se houver possibilidades no quarto atual, agenda lá
        schedule_first_interval(TSurgery, LPossibilities, (TinS, TfinS)),
        retract(agenda_operation_room1(Room, Day, Agenda)),
        insert_agenda((TinS, TfinS, OpCode), Agenda, Agenda1),
        assertz(agenda_operation_room1(Room, Day, Agenda1)),
        insert_agenda_doctors((TinS, TfinS, OpCode), Day, LDoctors),
        write('Cirurgia agendada no quarto atual: '), write(Room), nl,
        write('TinS='), write(TfinS), write(' CurrentTFinOp='), write(CurrentTFinOp), nl,
        NewTFinOp is max(CurrentTFinOp, TfinS),
        write('Atualizando TFinOp: '), write(NewTFinOp), nl
    ;
        % Caso contrário, tenta outro quarto
        findall(OtherRoom,
            (agenda_operation_room(OtherRoom, Day, _), OtherRoom \= Room),
            OtherRooms),
        try_schedule_in_other_room(OpCode, OtherRooms, Day, TSurgery, LDoctors, CurrentTFinOp, NewTFinOp)
    ),
    % Continuar agendando as próximas operações
    availability_all_surgeries(LOpCode, Room, Day, NewTFinOp, TFinOp).

try_schedule_in_other_room(_, [], _, _, _, TFinOp, TFinOp) :-
    write('Falha ao tentar agendar em outros quartos'), nl, !, fail. % Falha se nenhum outro quarto for viável
try_schedule_in_other_room(OpCode, [OtherRoom | Rest], Day, TSurgery, LDoctors, CurrentTFinOp, TFinOp) :-
    write('Tentando agendar OpCode='), write(OpCode), write(' em OtherRoom='), write(OtherRoom), nl,
    availability_operation(OpCode, OtherRoom, Day, LPossibilities, LDoctors),
    (LPossibilities \= [] ->
        % Se houver possibilidades no outro quarto, agenda lá
        schedule_first_interval(TSurgery, LPossibilities, (TinS, TfinS)),
        retract(agenda_operation_room1(OtherRoom, Day, Agenda)),
        insert_agenda((TinS, TfinS, OpCode), Agenda, Agenda1),
        assertz(agenda_operation_room1(OtherRoom, Day, Agenda1)),
        insert_agenda_doctors((TinS, TfinS, OpCode), Day, LDoctors),
        write('Cirurgia agendada em OtherRoom='), write(OtherRoom), nl,
        write('TFinS='), write(TfinS), write(' CurrentTFinOp='), write(CurrentTFinOp), nl,
        NewTFinOp is max(CurrentTFinOp, TfinS),
        write('Atualizando TFinOp após agendamento em outro quarto: '), write(NewTFinOp), nl
    ;
        % Caso contrário, tenta no próximo quarto
        try_schedule_in_other_room(OpCode, Rest, Day, TSurgery, LDoctors, CurrentTFinOp, TFinOp)
    ).


% Atualize a chamada para `schedule_all_surgeries` com o novo parâmetro `TFinOp`
% Exemplo de chamada:
% schedule_all_surgeries(or1, 20241028, TFinOp).



availability_operation(OpCode, Room, Day, LPossibilities, LDoctors) :-
    write('Verificando disponibilidade para OpCode='), write(OpCode), write(' em Room='), write(Room), write(' e Day='), write(Day), nl,
    surgery_id(OpCode, OpType),
    surgery(OpType, TAnesthesia, TSurgery, TCleaning),
    TotalTime is TAnesthesia + TSurgery + TCleaning,
    findall(Doctor, assignment_surgery(OpCode, Doctor), LDoctors),
    intersect_all_agendas(LDoctors, Day, LA),
    agenda_operation_room1(Room, Day, LAgenda),
    free_agenda0(LAgenda, LFAgRoom),
    intersect_2_agendas(LA, LFAgRoom, LIntAgDoctorsRoom),
    remove_unf_intervals(TSurgery, LIntAgDoctorsRoom, LPossibilities),
    calculate_room_occupancy(Room, Day, Occupancy),
    write('Possibilidades de agendamento: '), write(LPossibilities), nl,
    Occupancy + (TSurgery / 1440 * 100) =< 80. % Verifica se a ocupação está dentro do limite
    
% Calculate the room occupancy
calculate_room_occupancy(Room, Day, Occupancy) :-
    % Get all scheduled operations in the room on the day
    findall((Start, End), agenda_operation_room1(Room, Day, (Start, End, _)), AgendaList),
    sum_scheduled_time(AgendaList, TotalScheduledTime),
    % Calculate the occupancy percentage
    Occupancy is (TotalScheduledTime / 1440) * 100.

% Sum the total scheduled time of surgeries
sum_scheduled_time([], 0).
sum_scheduled_time([(Start, End)|Rest], TotalTime) :-
    sum_scheduled_time(Rest, RestTime),
    SurgeryTime is End - Start,
    TotalTime is RestTime + SurgeryTime.

    
remove_unf_intervals(_,[],[]).
remove_unf_intervals(TSurgery,[(Tin,Tfin)|LA],[(Tin,Tfin)|LA1]):-DT is Tfin-Tin+1,TSurgery=<DT,!,
    remove_unf_intervals(TSurgery,LA,LA1).
remove_unf_intervals(TSurgery,[_|LA],LA1):- remove_unf_intervals(TSurgery,LA,LA1).


schedule_first_interval(TSurgery,[(Tin,_)|_],(Tin,TfinS)):-
    TfinS is Tin + TSurgery - 1.

insert_agenda((TinS,TfinS,OpCode),[],[(TinS,TfinS,OpCode)]).
insert_agenda((TinS,TfinS,OpCode),[(Tin,Tfin,OpCode1)|LA],[(TinS,TfinS,OpCode),(Tin,Tfin,OpCode1)|LA]):-TfinS<Tin,!.
insert_agenda((TinS,TfinS,OpCode),[(Tin,Tfin,OpCode1)|LA],[(Tin,Tfin,OpCode1)|LA1]):-insert_agenda((TinS,TfinS,OpCode),LA,LA1).

insert_agenda_doctors(_,_,[]).
insert_agenda_doctors((TinS,TfinS,OpCode),Day,[Doctor|LDoctors]):-
    retract(agenda_staff1(Doctor,Day,Agenda)),
    insert_agenda((TinS,TfinS,OpCode),Agenda,Agenda1),
    assert(agenda_staff1(Doctor,Day,Agenda1)),
    insert_agenda_doctors((TinS,TfinS,OpCode),Day,LDoctors).



obtain_better_sol(Room,Day,AgOpRoomBetter,LAgDoctorsBetter,TFinOp):-
		get_time(Ti),
		(obtain_better_sol1(Room,Day);true),
		retract(better_sol(Day,Room,AgOpRoomBetter,LAgDoctorsBetter,TFinOp)),
            write('Final Result: AgOpRoomBetter='),write(AgOpRoomBetter),nl,
            write('LAgDoctorsBetter='),write(LAgDoctorsBetter),nl,
            write('TFinOp='),write(TFinOp),nl,
		get_time(Tf),
		T is Tf-Ti,
		write('Tempo de geracao da solucao:'),write(T),nl.


obtain_better_sol1(Room,Day):-
    asserta(better_sol(Day,Room,_,_,1441)),
    findall(OpCode,surgery_id(OpCode,_),LOC),!,
    permutation(LOC,LOpCode),
    retractall(agenda_staff1(_,_,_)),
    retractall(agenda_operation_room1(_,_,_)),
    retractall(availability(_,_,_)),
    findall(_,(agenda_staff(D,Day,Agenda),assertz(agenda_staff1(D,Day,Agenda))),_),
    agenda_operation_room(Room,Day,Agenda),assert(agenda_operation_room1(Room,Day,Agenda)),
    findall(_,(agenda_staff1(D,Day,L),free_agenda0(L,LFA),adapt_timetable(D,Day,LFA,LFA2),assertz(availability(D,Day,LFA2))),_),
    availability_all_surgeries(LOpCode,Room,Day),
    agenda_operation_room1(Room,Day,AgendaR),
		update_better_sol(Day,Room,AgendaR,LOpCode),
		fail.

update_better_sol(Day,Room,Agenda,LOpCode):-
                better_sol(Day,Room,_,_,FinTime),
                reverse(Agenda,AgendaR),
                evaluate_final_time(AgendaR,LOpCode,FinTime1),
             write('Analysing for LOpCode='),write(LOpCode),nl,
             write('now: FinTime1='),write(FinTime1),write(' Agenda='),write(Agenda),nl,
		FinTime1<FinTime,
             write('best solution updated'),nl,
                retract(better_sol(_,_,_,_,_)),
                findall(Doctor,assignment_surgery(_,Doctor),LDoctors1),
                remove_equals(LDoctors1,LDoctors),
                list_doctors_agenda(Day,LDoctors,LDAgendas),
		asserta(better_sol(Day,Room,Agenda,LDAgendas,FinTime1)).

evaluate_final_time([],_,1441).
evaluate_final_time([(_,Tfin,OpCode)|_],LOpCode,Tfin):-member(OpCode,LOpCode),!.
evaluate_final_time([_|AgR],LOpCode,Tfin):-evaluate_final_time(AgR,LOpCode,Tfin).

list_doctors_agenda(_,[],[]).
list_doctors_agenda(Day,[D|LD],[(D,AgD)|LAgD]):-agenda_staff1(D,Day,AgD),list_doctors_agenda(Day,LD,LAgD).

remove_equals([],[]).
remove_equals([X|L],L1):-member(X,L),!,remove_equals(L,L1).
remove_equals([X|L],[X|L1]):-remove_equals(L,L1).


    % Predicado para exibir as agendas dos doutores
    show_doctors_agendas :-
        findall((Doctor, Day, Agenda), agenda_staff1(Doctor, Day, Agenda), Agendas),
        write_agendas(Agendas).
    
    % Predicado auxiliar para escrever as agendas
    write_agendas([]).
    write_agendas([(Doctor, Day, Agenda) | Rest]) :-
        write('Doctor: '), write(Doctor), nl,
        write('Day: '), write(Day), nl,
        write('Agenda: '), write(Agenda), nl, nl,
        write_agendas(Rest).


% Predicado para exibir as agendas das salas de operação
show_rooms_agendas :-
    findall((Room, Day, Agenda), agenda_operation_room1(Room, Day, Agenda), Agendas),
    write_rooms_agendas(Agendas).

% Predicado auxiliar para escrever as agendas
write_rooms_agendas([]).
write_rooms_agendas([(Room, Day, Agenda) | Rest]) :-
    write('Room: '), write(Room), nl,
    write('Day: '), write(Day), nl,
    write('Agenda: '), write(Agenda), nl, nl,
    write_rooms_agendas(Rest).
