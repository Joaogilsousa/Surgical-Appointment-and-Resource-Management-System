:- dynamic generate_operation_intervals/7.
:- dynamic availability/3.
:- dynamic agenda_staff/3.
:- dynamic agenda_staff1/3.
:-dynamic agenda_operation_room/3.
:-dynamic agenda_operation_room1/3.
:-dynamic better_sol/5.


agenda_operation_room(or1,20241028,[]).


agenda_staff(d001,20241028,[(720,790,m01),(1080,1140,c01)]).
agenda_staff(d002,20241028,[(850,900,m02),(901,960,m02),(1380,1440,c02)]).
agenda_staff(d003,20241028,[(720,790,m01),(910,980,m02)]).
%agenda_staff(d001,20241028,[]).
%agenda_staff(d002,20241028,[]).
%agenda_staff(d003,20241028,[]).
agenda_staff(d011,20241028,[]).
agenda_staff(d012,20241028,[]).
agenda_staff(d023,20241028,[]).
agenda_staff(n024,20241028,[]).
agenda_staff(n029,20241028,[]).
agenda_staff(n022,20241028,[]).
agenda_staff(n025,20241028,[]).
agenda_staff(n030,20241028,[]).
agenda_staff(n031,20241028,[]).
agenda_staff(n026,20241028,[]).
agenda_staff(n027,20241028,[]).
agenda_staff(n028,20241028,[]).
agenda_staff(s001, 20241028, [(960, 1080, s01)]).
agenda_staff(d020, 20241028, []).

timetable(d001, 20241028, (0, 1200)).   % Disponível desde meia-noite até o meio-dia
timetable(d002, 20241028, (0, 1440)).   % Disponível o dia inteiro
timetable(d003, 20241028, (300, 1320)). % Disponível a partir das 5h
timetable(d011, 20241028, (0, 1200)).   % Disponível desde meia-noite até o meio-dia
timetable(d012, 20241028, (0, 1200)).   % Disponível desde meia-noite até o meio-dia
timetable(d023, 20241028, (600, 1200)). % Disponível a partir das 10h
timetable(n024, 20241028, (0, 1300)).   % Disponível desde meia-noite até 13h
timetable(n029, 20241028, (300, 1400)). % Disponível a partir das 5h
timetable(n022, 20241028, (0, 1200)).   % Disponível desde meia-noite até o meio-dia
timetable(n025, 20241028, (200, 1300)). % Disponível a partir das 3h
timetable(n030, 20241028, (400, 1400)). % Disponível a partir das 6h40
timetable(n031, 20241028, (0, 1200)).   % Disponível desde meia-noite até o meio-dia
timetable(n026, 20241028, (0, 1200)).   % Disponível desde meia-noite até o meio-dia
timetable(n027, 20241028, (0, 1300)).   % Disponível desde meia-noite até 13h
timetable(n028, 20241028, (400, 1200)). % Disponível a partir das 6h40
timetable(s001, 20241028, (0, 1400)).   % Disponível desde meia-noite até 14h
timetable(d020, 20241028, (0, 1440)).   % Disponível o dia inteiro


staff(d001,doctor,orthopaedist,[so2,so3,so4]).
staff(d002,doctor,anaesthetist,[so2,so3,so4]).
staff(d003,doctor,orthopaedist,[so2,so3,so4]).
staff(d011,doctor,orthopaedist,[so2,so4]).
staff(d012,doctor,orthopaedist,[so3,so4]).
staff(d023,doctor,anaesthetist,[so4]).
staff(n024,nurse,anaesthetist,[so2,so4]).
staff(n029,nurse,anaesthetist,[so3,so4]).
staff(n022,nurse,anaesthetist,[so2,so3,so4]).
staff(n025,nurse,circulating,[so3,so4]).
staff(n030,nurse,circulating,[so2,so3,so4]).
staff(n031,nurse,circulating,[so2,so4]).
staff(n026,nurse,instrumenting,[so3,so4]).
staff(n027,nurse,instrumenting,[so2,so3,so4]).
staff(n028,nurse,instrumenting,[so2,so4]).
staff(s001,assistant,medical_action,[so2,so3,so4]).
staff(d020, doctor, anaesthetist, [so2, so3, so4]).

% so4
assignment_surgery(so100003,d001).
assignment_surgery(so100003,d012).
assignment_surgery(so100003,d003).
assignment_surgery(so100003,n024).
assignment_surgery(so100003,n025).
assignment_surgery(so100003,n026).
assignment_surgery(so100003,s001).


assignment_surgery(so100005,d011).
assignment_surgery(so100005,d012).
assignment_surgery(so100005,d023).
assignment_surgery(so100005,n024).
assignment_surgery(so100005,n025).
assignment_surgery(so100005,n026).
assignment_surgery(so100005,s001).

% so2

assignment_surgery(so100001,d003).
assignment_surgery(so100001,d011).
assignment_surgery(so100001,d012).
assignment_surgery(so100001,d002).
assignment_surgery(so100001,n026).
assignment_surgery(so100001,n030).
assignment_surgery(so100001,n022).
assignment_surgery(so100001,s001).

assignment_surgery(so100004,d001).
assignment_surgery(so100004,d011).
assignment_surgery(so100004,d012).
assignment_surgery(so100004,d002).
assignment_surgery(so100004,n027).
assignment_surgery(so100004,n031).
assignment_surgery(so100004,n024).
assignment_surgery(so100004,s001).

% so3
assignment_surgery(so100002,d003).
assignment_surgery(so100002,d002).
assignment_surgery(so100002,d012).
assignment_surgery(so100002,n026).
assignment_surgery(so100002,n025).
assignment_surgery(so100002,n029).
assignment_surgery(so100002,s001).

% so4
assignment_surgery(so100008,d001).
assignment_surgery(so100008,d012).
assignment_surgery(so100008,d003).
assignment_surgery(so100008,n024).
assignment_surgery(so100008,n025).
assignment_surgery(so100008,n026).
assignment_surgery(so100008,s001).

assignment_surgery(so100010,d011).
assignment_surgery(so100010,d012).
assignment_surgery(so100010,d023).
assignment_surgery(so100010,n024).
assignment_surgery(so100010,n025).
assignment_surgery(so100010,n026).
assignment_surgery(so100010,s001).

% so2

assignment_surgery(so100006,d003).
assignment_surgery(so100006,d011).
assignment_surgery(so100006,d012).
assignment_surgery(so100006,d002).
assignment_surgery(so100006,n026).
assignment_surgery(so100006,n030).
assignment_surgery(so100006,n022).
assignment_surgery(so100006,s001).

assignment_surgery(so100009,d001).
assignment_surgery(so100009,d011).
assignment_surgery(so100009,d012).
assignment_surgery(so100009,d002).
assignment_surgery(so100009,n027).
assignment_surgery(so100009,n031).
assignment_surgery(so100009,n024).
assignment_surgery(so100009,s001).

% so3
assignment_surgery(so100007,d003).
assignment_surgery(so100007,d002).
assignment_surgery(so100007,d012).
assignment_surgery(so100007,n026).
assignment_surgery(so100007,n025).
assignment_surgery(so100007,n029).
assignment_surgery(so100007,s001).


surgery(so2,5,30,5).
surgery(so3,5,25,5).
surgery(so4,5,40,5).

surgery_id(so100001,so2).
surgery_id(so100002,so3).
surgery_id(so100003,so4).
surgery_id(so100004,so2).
surgery_id(so100005,so4).
surgery_id(so100006,so2).
%surgery_id(so100007,so3).
%surgery_id(so100008,so4).
%surgery_id(so100009,so2).
%surgery_id(so100010,so4).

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




schedule_all_surgeries(Room,Day):-
    retractall(agenda_staff1(_,_,_)),
    retractall(agenda_operation_room1(_,_,_)),
    retractall(availability(_,_,_)),
    findall(_,(agenda_staff(D,Day,Agenda),assertz(agenda_staff1(D,Day,Agenda))),_),
    agenda_operation_room(Or,Date,Agenda),assert(agenda_operation_room1(Or,Date,Agenda)),
    findall(_,(agenda_staff1(D,Date,L),free_agenda0(L,LFA),adapt_timetable(D,Date,LFA,LFA2),assertz(availability(D,Date,LFA2))),_),
    findall(OpCode,surgery_id(OpCode,_),LOpCode),
    write('LOpCode: '), write(LOpCode), nl,
    availability_all_surgeries(LOpCode,Room,Day), !.

availability_all_surgeries([], _, _) :-
    writeln('No more surgeries to schedule.'),
    !.
availability_all_surgeries([OpCode | LOpCode], Room, Day) :-
    surgery_id(OpCode, OpType),
    surgery(OpType, TAnesthesia, TSurgery, TCleaning),
    TotalTime is TCleaning + TAnesthesia + TSurgery,
    availability_operation(OpCode, Room, Day, LPossibilities, LDoctors),
    (
        LPossibilities \= [] ->
        (
        %ajustar aqui
            schedule_first_interval(TotalTime, LPossibilities, (TinS, TfinS)),
            retract(agenda_operation_room1(Room, Day, Agenda)),
            insert_agenda((TinS, TfinS, OpCode), Agenda, Agenda1),
            assertz(agenda_operation_room1(Room, Day, Agenda1)),
            insert_agenda_doctors((TinS, TfinS, OpCode), Day, LDoctors),
            availability_all_surgeries(LOpCode, Room, Day)
        )
        ; (
            writeln(['Error: No valid intervals for surgery:', OpCode]),
            fail
        )
    ).



availability_operation(OpCode, Room, Day, LPossibilities, LDoctors) :-
    surgery_id(OpCode, OpType),
    surgery(OpType, TAnesthesia, TSurgery, TCleaning),
    TotalTime is TCleaning + TAnesthesia + TSurgery,
    
    % os staffs que vou buscar têm que fazer parte dos LDoctors
    findall(Doctor, assignment_surgery(OpCode, Doctor), LDoctors),

    % Separar os staffs por tipo (anestesistas, cirurgiões, assistentes)
    findall(Doctor, (
        member(Doctor, LDoctors),
        staff(Doctor, Role, Specialty, _),
        (Role = doctor, Specialty = anaesthetist; Role = nurse, Specialty = anaesthetist)
    ), Anesthetists),

    findall(Doctor, (
        member(Doctor, LDoctors),
        staff(Doctor, Role, Specialty, _),
        (Role = doctor, Specialty = orthopaedist;
         Role = nurse, (Specialty = instrumenting; Specialty = circulating))
    ), Surgeons),

    findall(Doctor, (
        member(Doctor, LDoctors),
        staff(Doctor, Role, _, _),
        Role = assistant
    ), Assistants),

    % Interseção das agendas do anestesista e do enfermeiro anestesista
    agenda_operation_room1(Room, Day, LAgenda),
    free_agenda0(LAgenda, LFAgRoom),
    remove_unf_intervals(TotalTime, LFAgRoom, LPossibilities1),
    generate_operation_intervals(LPossibilities1, OpCode, Anesthetists, Surgeons, Assistants, Day, LPossibilities).


generate_operation_intervals(LPossibilities1, OpCode, Anesthetists, OtherDoctors, Assistants, Day, ResultingIntervals) :-
    surgery_id(OpCode, OpType),
    surgery(OpType, TAnesthesia, TSurgery, TCleaning),
    TotalTime is TAnesthesia + TSurgery + TCleaning,
    once((
        member((Start, End), LPossibilities1),
        between(Start, End, StartTime),
        EndTime is StartTime + TotalTime - 1,
        EndTime =< End,
        EndAnesthesia is StartTime + TAnesthesia - 1,
        StartSurgery is EndAnesthesia + 1,
        EndSurgery is StartSurgery + TSurgery - 1,
        StartCleaning is EndSurgery + 1,
        EndCleaning is StartCleaning + TCleaning - 1,
        all_available(Anesthetists, Day, StartTime, EndSurgery),
        all_available(OtherDoctors, Day, StartSurgery, EndSurgery),
        all_available(Assistants, Day, StartCleaning, EndCleaning),
        ResultingIntervals = [(StartTime, EndTime)]
    )).


all_available([], _, _, _).
all_available([Doctor|Rest], Day, Start, End) :-
    availability(Doctor, Day, Agenda),
    interval_available(Agenda, Start, End),
    all_available(Rest, Day, Start, End).


interval_available([], _, _) :- fail.
interval_available([(StartFree, EndFree)|_], Start, End) :-
    Start >= StartFree,
    End =< EndFree.
interval_available([_|Rest], Start, End) :-
    interval_available(Rest, Start, End).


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





remove_unf_intervals(_,[],[]).
remove_unf_intervals(TotalTime,[(Tin,Tfin)|LA],[(Tin,Tfin)|LA1]):-DT is Tfin-Tin+1,TotalTime=<DT,!,
    remove_unf_intervals(TotalTime,LA,LA1).
remove_unf_intervals(TotalTime,[_|LA],LA1):- remove_unf_intervals(TotalTime,LA,LA1).


schedule_first_interval(TotalTime, [(Tin, _)|_], (Tin, Tfin)) :-
    Tfin is Tin + TotalTime - 1.

insert_agenda((TinS,TfinS,OpCode),[],[(TinS,TfinS,OpCode)]).
insert_agenda((TinS,TfinS,OpCode),[(Tin,Tfin,OpCode1)|LA],[(TinS,TfinS,OpCode),(Tin,Tfin,OpCode1)|LA]):-TfinS<Tin,!.
insert_agenda((TinS,TfinS,OpCode),[(Tin,Tfin,OpCode1)|LA],[(Tin,Tfin,OpCode1)|LA1]):-insert_agenda((TinS,TfinS,OpCode),LA,LA1).

insert_agenda_doctors((TinS, TfinS, OpCode), Day, [Doctor | LDoctors]) :-
    surgery_id(OpCode, OpType),
    surgery(OpType, TAnesthesia, TSurgery, TCleaning),

    % Calcular os intervalos específicos
    EndAnesthesia is TinS + TAnesthesia - 1,
    StartSurgery is EndAnesthesia + 1,
    EndSurgery is StartSurgery + TSurgery - 1,
    StartCleaning is EndSurgery + 1,
    EndCleaning is StartCleaning + TCleaning - 1,

    % Verificar o papel e especialidade do doutor
    staff(Doctor, Role, Specialty, _),
    (
        % Caso do anestesista (médico ou enfermeiro)
        (
            (Role = doctor, Specialty = anaesthetist);
            (Role = nurse, Specialty = anaesthetist)
        ) ->
        (
            agenda_staff1(Doctor, Day, Agenda),
            insert_agenda((TinS, EndSurgery, OpCode), Agenda, NewAgenda),
            retract(agenda_staff1(Doctor, Day, Agenda)),
            assertz(agenda_staff1(Doctor, Day, NewAgenda))
        );

        % Caso do cirurgião (durante a cirurgia)
        (
            (Role = doctor, Specialty = orthopaedist);
            (Role = nurse, (Specialty = instrumenting; Specialty = circulating))
        ) ->
        (
            agenda_staff1(Doctor, Day, Agenda),
            insert_agenda((StartSurgery, EndSurgery, OpCode), Agenda, NewAgenda),
            retract(agenda_staff1(Doctor, Day, Agenda)),
            assertz(agenda_staff1(Doctor, Day, NewAgenda))
        );

        % Caso do assistente (apenas na limpeza)
        (Role = assistant) ->
        (
            agenda_staff1(Doctor, Day, Agenda),
            insert_agenda((StartCleaning, EndCleaning, OpCode), Agenda, NewAgenda),
            retract(agenda_staff1(Doctor, Day, Agenda)),
            assertz(agenda_staff1(Doctor, Day, NewAgenda))
        )
    ),

    % Processar os demais doutores da lista
    insert_agenda_doctors((TinS, TfinS, OpCode), Day, LDoctors).
    
    
    % Processar o próximo doutor na lista
        
    insert_agenda_doctors(_, _, []) :-
    writeln('All doctors processed for this surgery.').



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