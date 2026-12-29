const int BTN_SELECT=14;
const int BTN_NEXT=27;
bool prevselect=HIGH;
bool prevnext=HIGH;
bool isRunning=false;
int currentscreen=0;

void setup() {
  pinMode(BTN_SELECT, INPUT_PULLUP);
  pinMode(BTN_NEXT, INPUT_PULLUP);
  Serial.begin(115200);
  Serial.println("StudyPulse booting");
}

void loop() {
  int selectstate=digitalRead(BTN_SELECT);
  if(prevselect==HIGH&&selectstate==LOW){
    isRunning=!isRunning;
    if(isRunning==true){
      Serial.println("Timer running");
    }
    else{
      Serial.println("Timer paused");
    }
  }
  int nextstate=digitalRead(BTN_NEXT);
  if(prevnext==HIGH&&nextstate==LOW){
    currentscreen=(currentscreen+1)%2;
    if(currentscreen==0){
      Serial.println("Timer screen");
    }
    else{
      Serial.println("Task screen");
    }
  }
  prevselect=selectstate;
  prevnext=nextstate;
  delay(40); 
}
