
:- dynamic availability/3.
:- dynamic agenda_staff/3.
:- dynamic agenda_staff1/3.
:-dynamic agenda_operation_room/3.
:-dynamic agenda_operation_room1/3.
:-dynamic better_sol/5.
:- discontiguous remove_unf_intervals/3.


agenda_staff(d001,20241028,[(720,790,m01),(1080,1140,c01)]).
agenda_staff(d002,20241028,[(850,900,m02),(901,960,m02),(1380,1440,c02)]).
agenda_staff(d003,20241028,[(720,790,m01),(910,980,m02)]).
agenda_staff(d004,20241028,[(503,506, c04)]).
agenda_staff(n001,20241028,[(504,507, c03)]).
agenda_staff(t001,20241028,[]).

timetable(d001,20241028,(480,1200)).
timetable(d002,20241028,(500,1440)).
timetable(d003,20241028,(520,1320)).
timetable(d004,20241028,(500,1440)).
timetable(n001,20241028,(500,1440)).
timetable(t001,20241028,(500,1440)).





staff(d001,doctor,orthopaedist,[so2,so3,so4]).
staff(d002,doctor,orthopaedist,[so2,so3,so4]).
staff(d003,doctor,orthopaedist,[so2,so3,so4]).

staff(d004, doctor, anaesthetist, [so2, so3, so4]).

staff(n001, nurse, anaesthetist, [so2, so3, so4]).

staff(n002, nurse, circulating, [so2, so3, so4]).

staff(n003, nurse, instrumenting, [so2, so3, so4]).

staff(t001, assistant, medical_action, [so2, so3, so4]).


%surgery(SurgeryType,TAnesthesia,TSurgery,TCleaning).

surgery(so2,45,60,45).
surgery(so3,45,90,45).
surgery(so4,45,75,45).

surgery_id(so100001,so2).
surgery_id(so100002,so3).
surgery_id(so100003,so4).
%surgery_id(so100004,so2).
%surgery_id(so100005,so4).



assignment_surgery(so100001,d001).
assignment_surgery(so100002,d002).
assignment_surgery(so100003,d003).
assignment_surgery(so100004,d001).
assignment_surgery(so100004,d002).
assignment_surgery(so100005,d002).
assignment_surgery(so100005,d003).
assignment_surgery(so100001,d004).
assignment_surgery(so100001,n001).
assignment_surgery(so100002,d004).
assignment_surgery(so100002,n001).
assignment_surgery(so100003,d004).
assignment_surgery(so100003,n001).
assignment_surgery(so100004,d004).
assignment_surgery(so100004,n001).
assignment_surgery(so100001,t001).
assignment_surgery(so100002,t001).
assignment_surgery(so100003,t001).
assignment_surgery(so100004,t001).



agenda_operation_room(or1,20241028,[(520,579,so100000),(1000,1059,so099999)]).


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
    writeln(['Attempting to schedule surgery:', OpCode]),
    surgery_id(OpCode, OpType),
    surgery(OpType, TAnesthesia, TSurgery, TCleaning),
    TotalTime is TCleaning + TAnesthesia + TSurgery,
    writeln(['Surgery Times:', 'Anesthesia:', TAnesthesia, 'Surgery:', TSurgery, 'Cleaning:', TCleaning, 'Total:', TotalTime]),
    availability_operation(OpCode, Room, Day, LPossibilities, LDoctors),
    write('LPossibilities: '), writeln(LPossibilities),
    (
        LPossibilities \= [] ->
        (
        %ajustar aqui
            schedule_first_interval(TotalTime, LPossibilities, (TinS, TfinS)),
            writeln(['Scheduled Interval:', (TinS, TfinS)]),
            retract(agenda_operation_room1(Room, Day, Agenda)),
            insert_agenda((TinS, TfinS, OpCode), Agenda, Agenda1),
            assertz(agenda_operation_room1(Room, Day, Agenda1)),
            writeln(['Updated Room Agenda:', Agenda1]),
            insert_agenda_doctors((TinS, TfinS, OpCode), Day, LDoctors),
             writeln(['Doctors Agendas Updated']),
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
    %os staffs que vou buscar têm que fazer parte dos LDoctors
    findall(Doctor, assignment_surgery(OpCode, Doctor), LDoctors),
 (member(MedicalAssistant, LDoctors),
     staff(MedicalAssistant, assistant, medical_action, _) ->
        true;
        (
            writeln('Error: No medical assistant available for surgery'),
            fail
        )
    ),      
     write('[Medical Assistant Identified: ]'), writeln(MedicalAssistant),
       availability(MedicalAssistant, Day, FreeAgendaAssistant),
       write('[Medical Assistant Free Agenda: ]'), writeln(FreeAgendaAssistant),
    (member(DoctorAnesthetist, LDoctors),
        staff(DoctorAnesthetist, doctor, anaesthetist, _) ->
           true;
           (
               writeln('Error: No doctor anesthetist available for surgery'),
               fail
           )
       ),
        % Identificar o nurse anestesista
       (member(NurseAnesthetist, LDoctors),
        staff(NurseAnesthetist, nurse, anaesthetist, _) ->
           true;
           (
               writeln('Error: No nurse anesthetist available for surgery'),
               fail
           )
       ),
       
       
    % Interseção das agendas do anestesista e do enfermeiro anestesista
   Anesthetists = [DoctorAnesthetist, NurseAnesthetist],
   writeln('[Anesthetists: ]'), writeln(Anesthetists),
   
    exclude_non_surgeons(LDoctors, [DoctorAnesthetist, NurseAnesthetist, MedicalAssistant], OtherDoctors),
    write('[Other Doctors (Not Anesthetists or Assistant): ]'), writeln(OtherDoctors),

      % Interseção das agendas dos anestesistas
      intersect_all_agendas(Anesthetists, Day, FreeAnesthesiaAgenda),
      write('[Free Anesthesia Agenda: ]'), writeln(FreeAnesthesiaAgenda),
    intersect_all_agendas(OtherDoctors, Day, LA),
    write('[Intersected Agendas: ]'), writeln(LA),
    agenda_operation_room1(Room, Day, LAgenda),
    write('[Room Agenda: ]'), writeln(LAgenda),
    free_agenda0(LAgenda, LFAgRoom),
    write('[Free Room Agenda: ]'), writeln(LFAgRoom),
    remove_unf_intervals(TotalTime, LFAgRoom, LPossibilities1),
    write('[Possible Intervals (Total Time): ]'), writeln(LPossibilities1),
    
        
            % Extração de tempos de limpeza e interseção com a agenda do técnico
            extract_surgery_intervals(LPossibilities1, TAnesthesia + TSurgery, TCleaning, CleaningTimes),
            write('[Cleaning Intervals: ]'), writeln(CleaningTimes),
            intersect_2_agendas(CleaningTimes, FreeAgendaAssistant, CleaningPossibilities),
            write('[After Intersection (Technician): ]'), writeln(CleaningPossibilities),
            remove_unf_intervals(TCleaning, CleaningPossibilities, LPossibilitiesFAssistant),
            write('[Possible Intervals (Cleaning): ]'), writeln(LPossibilitiesFAssistant),
    extract_surgery_intervals(LPossibilities1, 0, TAnesthesia + TSurgery, AdjustedAnesthesiaPossibilities),
    writeln('[Adjusted Intervals (Anesthesia + Surgery): ]'), writeln(AdjustedAnesthesiaPossibilities),
    % Interseção com a agenda de anestesia
    intersect_2_agendas(AdjustedAnesthesiaPossibilities, FreeAnesthesiaAgenda, IntersectAnesthesia),
    writeln('[Intersection with Free Anesthesia Agenda: ]'), writeln(IntersectAnesthesia),   
    remove_unf_intervals(TSurgery + TAnesthesia, IntersectAnesthesia, LPossibilitiesFAnesthesia), 
    writeln('[Possible Intervals (Anesthesia): ]'), writeln(LPossibilitiesFAnesthesia),
    extract_surgery_intervals(LPossibilities1, TAnesthesia, TSurgery, AdjustedSurgeryPossibilities),
    write('[Surgery Intervals: ]'), writeln(AdjustedSurgeryPossibilities),
    intersect_2_agendas(AdjustedSurgeryPossibilities, LA, LIntAgDoctorsRoom),
    write('[After Intersection (Doctors): ]'), writeln(LIntAgDoctorsRoom),
    remove_unf_intervals(TSurgery, LIntAgDoctorsRoom, LPossibilitiesFSurgery),
    writeln('[Possible Intervals (Surgery): ]'), writeln(LPossibilitiesFSurgery),
findall(
    (StartAnesthesia, EndCleaning),
    (
        % Iterar sobre todos os intervalos de anestesia
        member((StartAnesthesia, EndAnesthesia), LPossibilitiesFAnesthesia),
        write('[Testing Anesthesia Interval: ]'), writeln((StartAnesthesia, EndAnesthesia)),

        % Calcular o tempo esperado para o fim da anestesia
        ExpectedEndAnesthesia is StartAnesthesia + TAnesthesia,
        write('[Expected End Anesthesia: ]'), writeln(ExpectedEndAnesthesia),

        % Iterar sobre todos os intervalos de cirurgia
        member((StartSurgery, EndSurgery), LPossibilitiesFSurgery),
        write('[Testing Surgery Interval: ]'), writeln((StartSurgery, EndSurgery)),

        (
            StartSurgery =:= ExpectedEndAnesthesia ->
            write('[Surgery Matches Expected Start: ]'), writeln(StartSurgery);
            write('[Surgery Start Does Not Match: ]'), writeln(StartSurgery),
            fail
        ),

        % Iterar sobre todos os intervalos de limpeza
        member((StartCleaning, EndCleaning), CleaningTimes),
        write('[Testing Cleaning Interval: ]'), writeln((StartCleaning, EndCleaning)),

        (
            StartCleaning =:= EndSurgery +1 ->
            write('[Cleaning Matches Expected Start: ]'), writeln(StartCleaning);
            write('[Cleaning Start Does Not Match: ]'), writeln(StartCleaning),
            fail
        ),

        (
            EndCleaning =:= StartAnesthesia + TotalTime -1 ->
            write('[End Cleaning Matches Expected End: ]'), writeln(EndCleaning);
            write('[End Cleaning Does Not Match Expected End: ]'), writeln(EndCleaning),
            write('[Expected End Surgery: ]'), writeln(StartSurgery + TotalTime),
            fail
        )
    ),
    LPossibilities
),
write('[Sequential Possibilities: ]'), writeln(LPossibilities).



    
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


exclude_non_surgeons([], _, []).
exclude_non_surgeons([Doctor | Rest], ExcludeList, FilteredDoctors) :-
    member(Doctor, ExcludeList), !,
    exclude_non_surgeons(Rest, ExcludeList, FilteredDoctors).
exclude_non_surgeons([Doctor | Rest], ExcludeList, [Doctor | FilteredDoctors]) :-
    exclude_non_surgeons(Rest, ExcludeList, FilteredDoctors).


% Função para extrair apenas os intervalos TSurgery
extract_surgery_intervals([], _, _, []).
extract_surgery_intervals([(Tin, _)|Rest], TAnesthesia, TSurgery, [(TinS, TfinS)|SurgeryRest]) :-
    TinS is Tin + TAnesthesia,
    TfinS is TinS + TSurgery - 1,
    extract_surgery_intervals(Rest, TAnesthesia, TSurgery, SurgeryRest).

% Intercepta as agendas dos doctors com os intervalos de cirurgia
% Caso base: nenhuma interseção se uma das listas é vazia.
% Caso base: nenhuma interseção se uma das listas é vazia.
intersect_all_surgery([], _, []) :- 
    writeln('No more intervals in the first list.'), 
    !.
intersect_all_surgery(_, [], []) :- 
    writeln('No more intervals in the second list.'), 
    !.

% Caso geral: processa o primeiro intervalo da primeira lista.
intersect_all_surgery([(Start1, End1) | Rest1], Intervals2, Result) :-
    writeln(['Processing interval:', (Start1, End1)]),
    % Encontra as interseções deste intervalo com todos os da segunda lista.
    findall((IntersectStart, IntersectEnd),
            (
                member((Start2, End2), Intervals2),
                writeln(['Comparing with:', (Start2, End2)]),
                Start1 < End2, Start2 < End1, % Condição de sobreposição
                IntersectStart is max(Start1, Start2),
                IntersectEnd is min(End1, End2),
                writeln(['Intersection found:', (IntersectStart, IntersectEnd)])
            ),
            Intersected),
    writeln(['Intersections for', (Start1, End1), ':', Intersected]),
    % Chama recursivamente para os intervalos restantes da primeira lista.
    intersect_all_surgery(Rest1, Intervals2, RestResult),
    % Combina os resultados das interseções.
    append(Intersected, RestResult, Result),
    writeln(['Accumulated Result:', Result]).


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
    EndAnesthesia is TinS + TAnesthesia,
    StartSurgery is EndAnesthesia,
    EndSurgery is StartSurgery + TSurgery - 1,
    StartCleaning is EndSurgery + 1,
    EndCleaning is StartCleaning + TCleaning - 1,

    % Depuração para o doutor atual
    writeln(['Processing doctor:', Doctor]),
    writeln(['Anesthesia:', (TinS, EndAnesthesia)]),
    writeln(['Surgery:', (StartSurgery, EndSurgery)]),
    writeln(['Cleaning:', (StartCleaning, EndCleaning)]),

    % Verificar o papel e especialidade do doutor
    (
        staff(Doctor, Role, Specialty, _),
        (
            % Caso do anestesista (médico ou enfermeiro)
            (Role = doctor, Specialty = anaesthetist; Role = nurse, Specialty = anaesthetist) ->
            (
                writeln(['Inserting anesthesia for:', Doctor]),
                agenda_staff1(Doctor, Day, Agenda),
                insert_agenda((TinS, EndSurgery, OpCode), Agenda, NewAgenda),
                retract(agenda_staff1(Doctor, Day, Agenda)),
                assertz(agenda_staff1(Doctor, Day, NewAgenda))
            );

            % Caso do cirurgião (durante a cirurgia)
            (Role = doctor, Specialty = orthopaedist) ->
            (
                writeln(['Inserting surgery for:', Doctor]),
                agenda_staff1(Doctor, Day, Agenda),
                insert_agenda((StartSurgery, EndSurgery, OpCode), Agenda, NewAgenda),
                retract(agenda_staff1(Doctor, Day, Agenda)),
                assertz(agenda_staff1(Doctor, Day, NewAgenda))
            );

            % Caso do assistente (apenas na limpeza)
            (Role = assistant) ->
            (
                writeln(['Inserting cleaning for:', Doctor]),
                agenda_staff1(Doctor, Day, Agenda),
                insert_agenda((StartCleaning, EndCleaning, OpCode), Agenda, NewAgenda),
                retract(agenda_staff1(Doctor, Day, Agenda)),
                assertz(agenda_staff1(Doctor, Day, NewAgenda))
            );

            % Caso padrão para outros papéis não processados
            writeln(['Doctor role not relevant for this surgery interval:', Doctor])
        )
    ),

    % Processar o próximo doutor na lista
    insert_agenda_doctors((TinS, TfinS, OpCode), Day, LDoctors).
insert_agenda_doctors(_, _, []) :-
    writeln('All doctors processed for this surgery.').


% Verificar se há conflito de intervalos
conflict((Tin, Tfin), [(Start, End, _)|_]) :-
    (Tin =< End, Tfin >= Start), !.
conflict(Interval, [_|Tail]) :-
    conflict(Interval, Tail).
conflict(_, []) :- false.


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