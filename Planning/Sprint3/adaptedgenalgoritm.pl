:-dynamic generations/1.
:-dynamic population/1.
:-dynamic prob_crossover/1.
:-dynamic prob_mutation/1.
:- dynamic availability/3.
:- dynamic agenda_staff/3.
:- dynamic agenda_staff1/3.
:-dynamic agenda_operation_room/3.
:-dynamic agenda_operation_room1/3.
:-dynamic better_sol/5.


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


surgeries(5).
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

agenda_operation_room(or1,20241028,[(520,579,ex1),(720,999,ex3),(1000,1059,ex2)]).
agenda_operation_room(or2,20241028,[(1000,1059,ex3)]).

% task(Id,ProcessTime,DueTime,PenaltyWeight).
task(t1,2,5,1).
task(t2,4,7,6).
task(t3,1,11,2).
task(t4,3,9,3).
task(t5,3,8,2).

% tasks(NTasks).
tasks(5).

% parameters initialization
initialize :- 
    write('Number of new generations: '), read(NG), 
    (retract(generations(_)); true), asserta(generations(NG)),
    
    write('Population size: '), read(PS),
    (retract(population(_)); true), asserta(population(PS)),
    
    write('Probability of crossover (%): '), read(P1),
    PC is P1 / 100, 
    (retract(prob_crossover(_)); true), asserta(prob_crossover(PC)),
    
    write('Probability of mutation (%): '), read(P2),
    PM is P2 / 100, 
    (retract(prob_mutation(_)); true), asserta(prob_mutation(PM)),

    write('Day for scheduling (YYYYMMDD): '), read(Day),
    (retract(day(_)); true), asserta(day(Day)). % Armazena o dia globalmente.

generate:-
    initialize,
    generate_population(Pop),
    write('Pop='),write(Pop),nl,
    evaluate_population(Pop,PopValue),
    write('PopValue='),write(PopValue),nl,
    order_population(PopValue,PopOrd),
    generations(NG),
    get_time(StartTime),
    generate_generation(0,NG,PopOrd, StartTime).

generate_population(Pop):-
    population(PopSize),
    surgeries(NumT),
findall(SurgeryID,surgery_id(SurgeryID,_),TasksList),
    generate_population(PopSize,TasksList,NumT,Pop).

generate_population(0,_,_,[]):-!.
generate_population(PopSize,TasksList,NumT,[Ind|Rest]):-
    PopSize1 is PopSize-1,
    generate_population(PopSize1,TasksList,NumT,Rest),
    generate_individual(TasksList,NumT,Ind),
    not(member(Ind,Rest)).
generate_population(PopSize,TasksList,NumT,L):-
    generate_population(PopSize,TasksList,NumT,L).
    


generate_individual([G],1,[G]):-!.

generate_individual(TasksList,NumT,[G|Rest]):-
    NumTemp is NumT + 1, % to use with random
    random(1,NumTemp,N),
    remove(N,TasksList,G,NewList),
    NumT1 is NumT-1,
    generate_individual(NewList,NumT1,Rest).

remove(1,[G|Rest],G,Rest).
remove(N,[G1|Rest],G,[G1|Rest1]):- N1 is N-1,
            remove(N1,Rest,G,Rest1).


evaluate_population([], []). % Caso base: população vazia retorna uma avaliação vazia.
evaluate_population([Ind|Rest], Result) :-
    (   evaluate(Ind, V) ->  % Se o indivíduo for válido, incluí-lo na avaliação.
        Result = [Ind*V|Rest1]
    ;   Result = Rest1       % Caso contrário, simplesmente ignorá-lo.
    ),
    evaluate_population(Rest, Rest1).



evaluate(Seq, V) :- 
    day(Day),                  % Obtém o valor do dia armazenado.
    schedule_all_surgeries(Seq, Room, Day, TFinOp), % Tenta agendar as cirurgias.
    V = TFinOp.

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
 
extract_surgery_codes([Ind*V], Codes) :- % Ajusta para lidar com o nível de aninhamento correto.
    Codes = Ind.                          % Atribui a lista de códigos à variável Codes.

     
 schedule_best_solution(Solution) :-
 extract_surgery_codes(Solution, SurgeryCodes),
     day(Day),
     schedule_all_surgeries(SurgeryCodes, Room, Day,TFinOp).    
 
 
 generate_generation(G, G, Pop, StartTime) :- 
  write('Final Generation '), write(G), write(':'), nl,
            write(Pop), nl,
     take(Pop, 1, BestSol),
     write('Better Solution That Was Found: '), write(BestSol), nl,
 schedule_best_solution(BestSol).
 
 
 
 
% Caso base: Última geração alcançada ou uma condição de parada é satisfeita
% Caso base: Última geração alcançada ou uma condição de parada é satisfeita
generate_generation(N, _, Pop, StartTime) :-
    get_time(EndTime),
    ElapsedTime is EndTime - StartTime,

    % Verificar a condição de tempo limite
    (ElapsedTime >= 60 ->
        write('Generation '), write(N), write(':'), nl,  % Escreve o número da geração
        write('Population: '), write(Pop), nl,          % Escreve a população
        take(Pop, 1, [BestKey*BestValue]),
        write('Best individual: '), write([BestKey*BestValue]), nl,
        write('Time limit reached. Final solution: '), nl,
        schedule_best_solution([BestKey*BestValue]), % Chama o agendamento
        !  % Interrompe a execução após satisfazer esta condição
    ;

    % Verificar a condição de valor do melhor indivíduo
    take(Pop, 1, [BestKey*BestValue]),
    (BestValue < 900 ->
        write('Generation '), write(N), write(':'), nl,  % Escreve o número da geração
        write('Population: '), write(Pop), nl,          % Escreve a população
        write('Best individual: '), write([BestKey*BestValue]), nl,
        write('Top individual with penalization < 1300 found: '), nl,
        schedule_best_solution([BestKey*BestValue]), % Chama o agendamento
        !  % Interrompe a execução após satisfazer esta condição
    ;
        false  % Continua somente se nenhuma condição for satisfeita
    )).

% Caso recursivo: Continuar evoluindo gerações
generate_generation(N, G, Pop, StartTime) :-
    write('Generation '), write(N), write(':'), nl,  % Escreve o número da geração
    write('Population: '), write(Pop), nl,          % Escreve a população

    % Continuar evolução se nenhuma condição de parada foi atendida
    select_top_percent(Pop, 30, Top),

    % Realizar permutação aleatória na população
    random_permutation(Pop, ShuffledPop),

    % Realizar crossover e mutação
    crossover(ShuffledPop, NPop1),
    mutation(NPop1, NPop),

    % Avaliar e ordenar os indivíduos
    evaluate_population(NPop, EvaluatedPop),
    append(Top, EvaluatedPop, CombinedPop),

    % Remover duplicados
    remove_duplicates(CombinedPop, UniquePop),
    order_population(UniquePop, OrderedPop),
    population(PopSize),

    % Selecionar os melhores indivíduos
    EliteSize is ceiling(PopSize * 0.3),
    elitist_population(PopSize, EliteSize, OrderedPop, FinalPop),
    order_population(FinalPop, NextPop),

    % Avançar para a próxima geração
    N1 is N + 1,
    generate_generation(N1, G, NextPop, StartTime).


remove_duplicates([], []).
remove_duplicates([H*V|T], [H*V|Result]) :-
    not(member(H*V, T)),
    remove_duplicates(T, Result).
remove_duplicates([_|T], Result) :-
    remove_duplicates(T, Result).


elitist_population(PopSize, EliteSize, NDPop, FinalPop):-
    take(NDPop,EliteSize,ElitePop), %Best 30% members of NDPop
    remove_sublists(NDPop,ElitePop,NEPop), %Removes the Elite from NDPop
    random_permutation(NEPop, NEPopR), %Shuffles remaining elements
    take(NEPopR,(PopSize - EliteSize), NonElitePop), % First 70% members of NEPopR
    append(ElitePop, NonElitePop, FinalPop). %Appends the elite and the randomly selected 70% 




take(_, 0, []) :- !. % Base case: If N is 0, the result is an empty list.
take([], _, []) :- !. % Base case: If the list is empty, return an empty list.
take([X|Xs], N, [X|Ys]) :-
    N > 0, 
    N1 is N - 1, % Decrement N.
    take(Xs, N1, Ys). % Recursively process the rest of the list.



order_by_random_value(Pop, OrderedPop) :-
    predsort(compare_random, Pop, OrderedPop).

compare_random(Delta, _*Value1, _*Value2) :-
    (Value1 < Value2 -> Delta = '<'; Delta = '>').



compare_individuals(Delta, _*Value1, _*Value2) :-
    (Value1 < Value2 -> Delta = '<'; Delta = '>').

    
    
remove_sublists([], _, []) :- !.

remove_sublists([X|R1], Sublists, [X|R2]) :-
    not(member(X, Sublists)), !,
    remove_sublists(R1, Sublists, R2).

remove_sublists([_|R1], Sublists, R2) :-
    remove_sublists(R1, Sublists, R2).    
    
    
    select_top_percent(Pop, Percent, Top):- 
        length(Pop, Len), 
        TopCount is round(Len * Percent / 100), % Calcula o número de indivíduos a selecionar
        length(Top, TopCount), 
        append(Top, _, Pop). % Os melhores já estão no início devido à ordenação.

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
write('LOpCode='),write(LOpCode),nl,
    % Resetar todas as agendas temporárias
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
    surgery_id(OpCode, OpType),
    surgery(OpType, TAnesthesia, TSurgery, TCleaning),
    TotalTime is TAnesthesia + TSurgery + TCleaning,
    % Tentar agendar a operação no quarto atual ou em outro
    availability_operation(OpCode, Room, Day, LPossibilities, LDoctors),
    (LPossibilities \= [] ->
        % Se houver possibilidades no quarto atual, agenda lá
        schedule_first_interval(TSurgery, LPossibilities, (TinS, TfinS)),
        retract(agenda_operation_room1(Room, Day, Agenda)),
        insert_agenda((TinS, TfinS, OpCode), Agenda, Agenda1),
        assertz(agenda_operation_room1(Room, Day, Agenda1)),
        insert_agenda_doctors((TinS, TfinS, OpCode), Day, LDoctors),
        NewTFinOp is max(CurrentTFinOp, TfinS)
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
    availability_operation(OpCode, OtherRoom, Day, LPossibilities, LDoctors),
    (LPossibilities \= [] ->
        % Se houver possibilidades no outro quarto, agenda lá
        schedule_first_interval(TSurgery, LPossibilities, (TinS, TfinS)),
        retract(agenda_operation_room1(OtherRoom, Day, Agenda)),
        insert_agenda((TinS, TfinS, OpCode), Agenda, Agenda1),
        assertz(agenda_operation_room1(OtherRoom, Day, Agenda1)),
        insert_agenda_doctors((TinS, TfinS, OpCode), Day, LDoctors),
        TFinOp is max(CurrentTFinOp, TfinS)
    ;
        % Caso contrário, tenta no próximo quarto
        try_schedule_in_other_room(OpCode, Rest, Day, TSurgery, LDoctors, CurrentTFinOp, TFinOp)
    ).


% Atualize a chamada para `schedule_all_surgeries` com o novo parâmetro `TFinOp`
% Exemplo de chamada:
% schedule_all_surgeries(or1, 20241028, TFinOp).



availability_operation(OpCode, Room, Day, LPossibilities, LDoctors) :-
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
