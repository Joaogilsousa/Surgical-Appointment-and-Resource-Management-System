:-dynamic generations/1.
:-dynamic population/1.
:-dynamic prob_crossover/1.
:-dynamic prob_mutation/1.
:-dynamic stab_gens/1.

:-dynamic agenda_staff/3.
:-dynamic agenda_staff1/3.
:-dynamic agenda_operation_room/3.
:-dynamic agenda_operation_room1/3.

% knowladge base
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

assignment_surgery(so100001,d001).
assignment_surgery(so100002,d002).
assignment_surgery(so100003,d003).
assignment_surgery(so100004,d001).
assignment_surgery(so100005,d002).

agenda_operation_room(or1,20241028,[(490,579,so100000),(1000,1059,so099999)]).
agenda_operation_room(or2,20241028,[]).
agenda_operation_room(or3,20241028,[(490,579,so100099),(1000,1059,so100021)]).



%===================================================================================

% task(Id,ProcessTime,DueTime,PenaltyWeight).
task(t1,2,5,1).
task(t2,4,7,6).
task(t3,1,11,2).
task(t4,3,9,3).
task(t5,3,8,2).

% tasks(NTasks).
surgeries(N):-
    findall(OpCode,surgery_id(OpCode,_),LOpCode),
    length(LOpCode, N).

%===================================================================================

% Methods from the old file that will be used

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

    availability_all_surgeries(LOpCode,Room,Day),!.

availability_all_surgeries([],_,_).
availability_all_surgeries([OpCode|LOpCode],Room,Day):-
    surgery_id(OpCode,OpType),
    surgery(OpType,_,TSurgery,_),
    availability_operation(OpCode,Room,Day,LPossibilities,LDoctors),
    schedule_first_interval(TSurgery,LPossibilities,(TinS,TfinS)),
    retract(agenda_operation_room1(Room,Day,Agenda)),
    insert_agenda((TinS,TfinS,OpCode),Agenda,Agenda1),
    assertz(agenda_operation_room1(Room,Day,Agenda1)),
    insert_agenda_doctors((TinS,TfinS,OpCode),Day,LDoctors),
    availability_all_surgeries(LOpCode,Room,Day).

availability_operation(OpCode,Room,Day,LPossibilities,LDoctors):-surgery_id(OpCode,OpType),surgery(OpType,_,TSurgery,_),
    findall(Doctor,assignment_surgery(OpCode,Doctor),LDoctors),
    intersect_all_agendas(LDoctors,Day,LA),
    agenda_operation_room1(Room,Day,LAgenda),
    free_agenda0(LAgenda,LFAgRoom),
    intersect_2_agendas(LA,LFAgRoom,LIntAgDoctorsRoom),
    remove_unf_intervals(TSurgery,LIntAgDoctorsRoom,LPossibilities).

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

%************************************************
% ja tenho o evaluate_population, e remove_duplicates, depois ver se substituo ou nao
% Caso base: sem operações, tempo final é 1441.
evaluate_final_time([], _, 1441).

% Caso recursivo: calcula o tempo final da última operação válida no indivíduo.
evaluate_final_time([(Start, End, OpCode)], LOpCodes, End) :- 
    % Se for a última cirurgia, retorna o tempo final sem fazer o max
    member(OpCode, LOpCodes).

evaluate_final_time([(Start, End, OpCode)|Rest], LOpCodes, LastTime) :-
    % Avalia o tempo final das operações subsequentes
    evaluate_final_time(Rest, LOpCodes, RestTimes), 
    % Verifica se a operação é válida (OpCode está em LOpCodes)
    (   member(OpCode, LOpCodes) -> 
        % Se for válida, mantém o maior tempo final
        LastTime is max(End, RestTimes)
    ; 
        % Se não for válida, mantém o tempo final acumulado até agora
        LastTime = RestTimes
    ).



list_doctors_agenda(_,[],[]).
list_doctors_agenda(Day,[D|LD],[(D,AgD)|LAgD]):-agenda_staff1(D,Day,AgD),list_doctors_agenda(Day,LD,LAgD).

remove_equals([],[]).
remove_equals([X|L],L1):-member(X,L),!,remove_equals(L,L1).
remove_equals([X|L],[X|L1]):-remove_equals(L,L1).

%************************************************

obtain_better_sol(Room, Day, AgOpRoomBetter, LAgDoctorsBetter) :-
    (obtain_better_sol1(Room, Day); true),
    retract(better_sol(Day, Room, AgOpRoomBetter, LAgDoctorsBetter)),
    % Output apenas da agenda das cirurgias
    write('Agenda das Cirurgias: '), nl,
    write(AgOpRoomBetter), nl.

obtain_better_sol1(Room, Day) :-
    asserta(better_sol(Day, Room, _, _)),
    findall(OpCode, surgery_id(OpCode, _), LOC), !,
    random_permutation(LOC, LOpCode), % Embaralha a lista para gerar ordens aleatórias
    retractall(agenda_staff1(_, _, _)),
    retractall(agenda_operation_room1(_, _, _)),
    retractall(availability(_, _, _)),
    findall(_, (agenda_staff(D, Day, Agenda), assertz(agenda_staff1(D, Day, Agenda))), _),
    agenda_operation_room(Room, Day, Agenda),
    assert(agenda_operation_room1(Room, Day, Agenda)),
    findall(_, (
        agenda_staff1(D, Day, L),
        free_agenda0(L, LFA),
        adapt_timetable(D, Day, LFA, LFA2),
        assertz(availability(D, Day, LFA2))
    ), _),
    availability_all_surgeries(LOpCode, Room, Day),
    agenda_operation_room1(Room, Day, AgendaR),
    update_better_sol(Day, Room, AgendaR, LOpCode).


update_better_sol(Day,Room,Agenda,LOpCode):-
                better_sol(Day,Room,_,_),
                reverse(Agenda,AgendaR),
                %evaluate_final_time(AgendaR,LOpCode,FinTime1),
             %write('Analysing for LOpCode='),write(LOpCode),nl,
             %write('now: FinTime1='),write(FinTime1),write(' Agenda='),write(Agenda),nl,
		%FinTime1<FinTime,
             %write('best solution updated'),nl,
                retract(better_sol(_,_,_,_)),
                findall(Doctor,assignment_surgery(_,Doctor),LDoctors1),
                remove_equals(LDoctors1,LDoctors),
                %list_doctors_agenda(Day,LDoctors,LDAgendas),
		asserta(better_sol(Day,Room,Agenda,LDAgendas)).

%===================================================================================

% parameters initialization
initialize:-
    write('Number of new generations: '),read(NG), 			
    (retract(generations(_));true), asserta(generations(NG)),

    write('Number of generations until stabilization: '),read(GS), 			
    (retract(stab_gens(_));true), asserta(stab_gens(GS)),

	write('Population size: '),read(PS),
	(retract(population(_));true), asserta(population(PS)),

	write('Probability of crossover (%):'), read(P1),
	PC is P1/100, 
	(retract(prob_crossover(_));true), 	asserta(prob_crossover(PC)),

	write('Probability of mutation (%):'), read(P2),
	PM is P2/100, 
	(retract(prob_mutation(_));true), asserta(prob_mutation(PM)).


% 30 porcento dos melhores elementos da população passam para a próxima população
generate:-
    initialize,
    % Verificar se n ha repetidos, se houver, gerar outra vez
    generate_population(Pop),
    write('\nPop='),write(Pop),nl,
    evaluate_population(Pop,PopValue),
    write('\nPopValue='),write(PopValue),nl,nl,
    order_population(PopValue,PopOrd),
    take(PopOrd,1,LastBetterSol),
    Counter is 0,
    generations(NG),
    stab_gens(GS),
    get_time(StartTime),
    write(Counter),write(' '), write(GS),
    generate_generation(0,NG,PopOrd,StartTime,LastBetterSol,Counter,GS).


% Main entry point to generate the population
generate_population(Pop) :-
    population(PopSize), % Get the population size from a predefined fact
    findall(Day, agenda_operation_room(_, Day, _), Days), % Get all days with scheduled surgeries
    sort(Days, UniqueDays), % Remove duplicate days to schedule
    generate_population(PopSize, UniqueDays, Pop, 1), % Start with the first room
    print_population(Pop). % Print the generated population in a user-friendly way

% Base case: when population size is 0, return an empty list
generate_population(0, _, [], _) :- !.

% Recursive case: generate the population by calling generate_individual to generate each individual
generate_population(PopSize, UniqueDays, [Ind|Rest], CurrentRoom) :-
    PopSize1 is PopSize - 1,
    generate_individual(UniqueDays, Ind, CurrentRoom), % Generate a single individual
    findall(Room, agenda_operation_room(Room, _, _), AllRooms), % Get all rooms available across all days
    length(AllRooms, TotalRooms), % Get the total number of rooms
    NewCurrentRoom is (CurrentRoom mod TotalRooms) + 1, % Increment the room and wrap to 1 if needed
    generate_population(PopSize1, UniqueDays, Rest, NewCurrentRoom). % Continue for the rest of the population

% Generate a single individual by scheduling surgeries across rooms sequentially for a given day
generate_individual(UniqueDays, Individual, CurrentRoom) :-
    random_member(Day, UniqueDays), % Select a random day
    findall(Room, agenda_operation_room(Room, Day, _), Rooms), % Get all rooms available for that day
    length(Rooms, TotalRooms), % Get the total number of rooms for this day
    room_selector(Rooms, CurrentRoom, Room), % Select the room to schedule
    generate_surgery_schedule(Room, Day, Individual). % Schedule surgeries for the room

% Helper predicate: Generate the surgery schedule for a given room and day
generate_surgery_schedule(Room, Day, Schedule) :-
    obtain_better_sol(Room, Day, AgOpRoomBetter, _), % Get the surgery schedule for the room
    Schedule = AgOpRoomBetter.

% room_selector/3 selects the next room in the sequence and updates the current room index.
room_selector(Rooms, CurrentRoom, SelectedRoom) :-
    length(Rooms, TotalRooms), % Get the total number of rooms for the day
    % Wrap around the room selector if CurrentRoom exceeds the number of rooms
    RoomIndex is (CurrentRoom - 1) mod TotalRooms + 1,
    nth1(RoomIndex, Rooms, SelectedRoom).

% Print the entire population in a user-friendly way
print_population([]) :-
    write('Population fully printed.'), nl.

print_population([Ind|Rest]) :-
    write('Individual: '), nl,
    print_individual(Ind), % Chamada para imprimir o indivíduo
    nl, % Separação visual entre indivíduos
    print_population(Rest).

% Print a single individual
print_individual([]) :-
    write('End of individual.'), nl.

print_individual([(Start, End, OpCode)|Rest]) :-
    format('  Start: ~w, End: ~w, OpCode: ~w~n', [Start, End, OpCode]),
    print_individual(Rest).




remove(1,[G|Rest],G,Rest).
remove(N,[G1|Rest],G,[G1|Rest1]):- N1 is N-1,
            remove(N1,Rest,G,Rest1).


% Caso base: população vazia.
evaluate_population([], [], _).

% Caso recursivo: avalia o último tempo final para cada indivíduo.
evaluate_population([Ind|Rest], [Ind*LastTime|Rest1], LOpCodes) :-
    % Calcula o tempo final do indivíduo.
    evaluate_final_time(Ind, LOpCodes, LastTime),
    
    % Escreve o tempo final ao lado do indivíduo (para visualização).
    write('Indivíduo: '), write(Ind), nl,
    write('Tempo final: '), write(LastTime), nl,

    % Recursão para o restante da população.
    evaluate_population(Rest, Rest1, LOpCodes).


evaluate(Seq,V):- evaluate(Seq,0,V).

evaluate([ ],_,0).
evaluate([T|Rest],Inst,V):-
    task(T,Dur,Due,Pen),
    FinInst is Inst+Dur,
    evaluate(Rest,FinInst,VRest),
    ((FinInst =< Due,!, VT is 0) ; (VT is (FinInst-Due)*Pen)),
    V is VT+VRest.

order_population(PopValue,PopValueOrd):-
    bsort(PopValue,PopValueOrd).

bsort([X],[X]):-!.
bsort([X|Xs],Ys):-
    bsort(Xs,Zs),
    bchange([X|Zs],Ys).


bchange([X],[X]):-!.

bchange([X*VX,Y*VY|L1],[Y*VY|L2]):-
    VX>VY,!,
    bchange([X*VX|L1],L2).

bchange([X|L1],[X|L2]):-bchange(L1,L2).
    
% Condicao de paragem caso encontre uma solução com penalização 10 e também quando as solucoes elite nao se modificam ha 5 geracoes
generate_generation(G,G,Pop,StartTime,LastBetterSol,Counter,GS):- !,
    get_time(EndTime),
    ElapsedTime is EndTime - StartTime,
    (ElapsedTime >= 60 -> % after 1 minute it stops
        write('Time limit reached. Final solution: '), nl,
        write(Pop), nl,
        take(Pop, 1, BestSol),
        write('Better Solution That Was Found: '), write(BestSol), nl
    ;   (member(_*10, Pop) -> % Verifica se há uma penalização igual a 10
            write('Solution with penalization 10 found: '), nl,
            write(Pop), nl,
            take(Pop, 1, BestSol),
            write('Better Solution That Was Found: '), write(BestSol), nl
        ;   (Counter >= GS ->
                write('Solution stabilized: '), nl,
                write(Pop), nl,
                take(Pop, 1, BestSol),
                write('Better Solution That Was Found: '), write(BestSol), nl
            ;
                write('Generation '), write(G), write(':'), nl, write(Pop), nl,
                take(Pop, 1, BestSol),
                write('Better Solution That Was Found: '), write(BestSol), nl
            )
        )
    ).

generate_generation(N,G,Pop,StartTime,LastBetterSol,Counter,GS):- 
    get_time(EndTime),
    ElapsedTime is EndTime - StartTime,
    (ElapsedTime >= 60 -> 
        write('Time limit reached. Final solution: '), nl,
        write(Pop), nl,
        take(Pop, 1, BestSol),
        write('Better Solution That Was Found: '), write(BestSol), nl
    ; (member(_*10, Pop) -> % Verifica se há uma penalização igual a 10
            write('Solution with penalization 10 found: '), nl,
            write(Pop), nl,
            take(Pop, 1, BestSol),
            write('Better Solution That Was Found: '), write(BestSol), nl
        ;   (Counter >= GS ->
                write('Solution stabilized: '), nl,
                write(Pop), nl,
                take(Pop, 1, BestSol),
                write('Better Solution That Was Found: '), write(BestSol), nl
            ;

                write('Generation '), write(N), write(':'), nl, write(Pop), nl,

                write('\nLast Better Solution: '), write(LastBetterSol), nl, nl,

                random_permutation(Pop, PopShuffled), % Shuffle before crossover to ensure the crossover is random

                crossover(PopShuffled, NPop1),
                mutation(NPop1, NPopMut),

                % Avalia e ordena a nova população
                evaluate_population(NPopMut, NPopMutEval),
                order_population(NPopMutEval, NPopMutEvalOrd),
                write('\nAfter evaluate and order: '), write(NPopMutEvalOrd), nl, nl,

                % Combinar população original com a pós-mutação
                append(PopShuffled, NPopMutEvalOrd, CombinedPop),
                write('\nAfter append: '), write(CombinedPop), nl, nl,
                remove_duplicates(CombinedPop, NDPop), % Remove duplicados
                write('\nAfter remove dups: '), write(NDPop), nl, nl,

                order_population(NDPop, NDPopOrd),

                population(PopSize),
                EliteSize is ceiling(PopSize * 0.3), % Calcula elite (30%)

                % Seleciona os melhores e os adiciona à próxima geração
                elitist_population(PopSize, EliteSize, NDPopOrd, NPopFinal),
                write('\nAfter elitist_population: '), write(NPopFinal), nl, nl,
                % Avalia e ordena a nova população
                order_population(NPopFinal, NPopFinalOrd),
                take(NPopFinalOrd,1,LastBetterSol1),

                check_solution_stability(LastBetterSol,LastBetterSol1,Counter,NewCounter),

                write('\nCurrent Counter'),write(NewCounter), nl,

                write('\nFinal Result: '), write(NPopFinalOrd), nl, nl,
                N1 is N + 1,
                generate_generation(N1, G, NPopFinalOrd, StartTime,LastBetterSol1,NewCounter,GS)
            )
        )
    ).


% predicado para remover repetidos de uma lista
remove_duplicates([], []). % Caso base: lista vazia retorna lista vazia.
remove_duplicates([H|T], Result) :-
    member(H, T), % Verifica se H já aparece no restante da lista.
    remove_duplicates(T, Result). % Ignora H e continua com o restante.
remove_duplicates([H|T], [H|Result]) :-
    \+ member(H, T), % Verifica que H não aparece no restante da lista.
    remove_duplicates(T, Result). % Adiciona H e continua.

elitist_population(PopSize, EliteSize, NDPop, FinalPop):-
    take(NDPop,EliteSize,ElitePop), %Best 30% members of NDPop
    remove_sublists(NDPop,ElitePop,NEPop), %Removes the Elite from NDPop
    random_permutation(NEPop, NEPopR), %Shuffles remaining elements
    take(NEPopR,(PopSize - EliteSize), NonElitePop), % First 70% members of NEPopR
    append(ElitePop, NonElitePop, FinalPop), %Appends the elite and the randomly selected 70% 
    write('FinalPop in elitist_population: '), write(FinalPop), nl.

check_solution_stability(BestSol, LastBest,Counter,NewCounter) :-
    (BestSol == LastBest -> % If solutions are the same
        NewCounter is Counter + 1, % Increment counter
        write('No change in solution, counter incremented.'), nl,
        write(BestSol),write(' == '),write(LastBest), nl
    ; 
        NewCounter is 0, % Increment counter
        write('Solution changed, counter reset.'), nl,
        write(BestSol),write(' != '),write(LastBest), nl
    ).

    

take(_, 0, []) :- !. % Base case: If N is 0, the result is an empty list.
take([], _, []) :- !. % Base case: If the list is empty, return an empty list.
take([X|Xs], N, [X|Ys]) :-
    N > 0, 
    N1 is N - 1, % Decrement N.
    take(Xs, N1, Ys). % Recursively process the rest of the list.

get_penalization(Input, Number) :-
    atom_chars(Input, CharList),       % Converte a string em uma lista de caracteres
    find_after_star(CharList, NumChars), % Encontra os caracteres após '*'
    number_chars(Number, NumChars).    % Converte a lista de caracteres para número

% Caso base: Quando encontramos o '*', o restante da lista é o número
find_after_star(['*' | Rest], Rest).
% Caso recursivo: Continua percorrendo a lista até encontrar o '*'
find_after_star([_ | T], Result) :-
    find_after_star(T, Result).


generate_crossover_points(P1,P2):- generate_crossover_points1(P1,P2).

generate_crossover_points1(P1,P2):-
	surgeries(N),
	NTemp is N+1,
	random(1,NTemp,P11),
	random(1,NTemp,P21),
	P11\==P21,!,
	((P11<P21,!,P1=P11,P2=P21);P1=P21,P2=P11).
generate_crossover_points1(P1,P2):-
	generate_crossover_points1(P1,P2).


crossover([ ],[ ]).
crossover([Ind*_],[Ind]).
crossover([Ind1*_,Ind2*_|Rest],[NInd1,NInd2|Rest1]):-
	generate_crossover_points(P1,P2),
	prob_crossover(Pcruz),random(0.0,1.0,Pc),
	((Pc =< Pcruz,!,
        cross(Ind1,Ind2,P1,P2,NInd1),
	  cross(Ind2,Ind1,P1,P2,NInd2))
	;
	(NInd1=Ind1,NInd2=Ind2)),
	crossover(Rest,Rest1).

fillh([ ],[ ]).

fillh([_|R1],[h|R2]):-
	fillh(R1,R2).

sublist(L1,I1,I2,L):-I1 < I2,!,
    sublist1(L1,I1,I2,L).

sublist(L1,I1,I2,L):-sublist1(L1,I2,I1,L).

sublist1([X|R1],1,1,[X|H]):-!, fillh(R1,H).

sublist1([X|R1],1,N2,[X|R2]):-!,N3 is N2 - 1,
	sublist1(R1,1,N3,R2).

sublist1([_|R1],N1,N2,[h|R2]):-N3 is N1 - 1,
		N4 is N2 - 1,
		sublist1(R1,N3,N4,R2).

rotate_right(L,K,L1):- surgeries(N),
	T is N - K,
	rr(T,L,L1).

rr(0,L,L):-!.

rr(N,[X|R],R2):- N1 is N - 1,
	append(R,[X],R1),
	rr(N1,R1,R2).

remove([],_,[]):-!.

remove([X|R1],L,[X|R2]):- not(member(X,L)),!,
        remove(R1,L,R2).

remove([_|R1],L,R2):-
    remove(R1,L,R2).

remove_sublists([], _, []) :- !.

remove_sublists([X|R1], Sublists, [X|R2]) :-
    not(member(X, Sublists)), !,
    remove_sublists(R1, Sublists, R2).

remove_sublists([_|R1], Sublists, R2) :-
    remove_sublists(R1, Sublists, R2).


insert([],L,_,L):-!.
insert([X|R],L,N,L2):-
    surgeries(T),
    ((N>T,!,N1 is N mod T);N1 = N),
    insert1(X,N1,L,L1),
    N2 is N + 1,
    insert(R,L1,N2,L2).


insert1(X,1,L,[X|L]):-!.
insert1(X,N,[Y|L],[Y|L1]):-
    N1 is N-1,
    insert1(X,N1,L,L1).

cross(Ind1,Ind2,P1,P2,NInd11):-
    sublist(Ind1,P1,P2,Sub1),
    surgeries(NumT),
    R is NumT-P2,
    rotate_right(Ind2,R,Ind21),
    remove(Ind21,Sub1,Sub2),
    P3 is P2 + 1,
    insert(Sub2,Sub1,P3,NInd1),
    removeh(NInd1,NInd11).


removeh([],[]).

removeh([h|R1],R2):-!,
    removeh(R1,R2).

removeh([X|R1],[X|R2]):-
    removeh(R1,R2).

mutation([],[]).
mutation([Ind|Rest],[NInd|Rest1]):-
	prob_mutation(Pmut),
	random(0.0,1.0,Pm),
	((Pm < Pmut,!,mutacao1(Ind,NInd));NInd = Ind),
	mutation(Rest,Rest1).

mutacao1(Ind,NInd):-
	generate_crossover_points(P1,P2),
	mutacao22(Ind,P1,P2,NInd).

mutacao22([G1|Ind],1,P2,[G2|NInd]):-
	!, P21 is P2-1,
	mutacao23(G1,P21,Ind,G2,NInd).
mutacao22([G|Ind],P1,P2,[G|NInd]):-
	P11 is P1-1, P21 is P2-1,
	mutacao22(Ind,P11,P21,NInd).

mutacao23(G1,1,[G2|Ind],G2,[G1|Ind]):-!.
mutacao23(G1,P,[G|Ind],G2,[G|NInd]):-
	P1 is P-1,
	mutacao23(G1,P1,Ind,G2,NInd).