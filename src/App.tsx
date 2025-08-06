import React, { useState, useEffect, useRef } from 'react';
import {
  FluentProvider,
  webLightTheme,
  makeStyles,
  shorthands,
  tokens,
  Dropdown,
  Option,
  Input,
  Button,
  Textarea,
  Card,
  Title1,
  Field,
  Toast,
  Toaster,
  useToastController,
  ToastTitle,
  useId
} from '@fluentui/react-components';
import {
  Copy24Regular,
  DocumentText24Regular
} from '@fluentui/react-icons';

const useStyles = makeStyles({
  root: {
    ...shorthands.padding('40px', '20px'),
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    backgroundColor: tokens.colorNeutralBackground2,
    minHeight: '100vh',
    fontFamily: tokens.fontFamilyBase,
  },
  container: {
    maxWidth: '600px',
    width: '100%',
  },
  card: {
    ...shorthands.padding('30px'),
    display: 'flex',
    flexDirection: 'column',
    ...shorthands.gap('18px'),
  },
  title: {
    textAlign: 'center',
    ...shorthands.margin('0', '0', '20px'),
  },
  field: {
    display: 'flex',
    flexDirection: 'column',
    ...shorthands.gap('8px'),
  },
  buttonGroup: {
    display: 'flex',
    flexDirection: 'column',
    ...shorthands.gap('12px'),
  },
  fieldHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    ...shorthands.margin('0', '0', '8px'),
  },
  fieldLabel: {
    fontWeight: tokens.fontWeightSemibold,
    fontSize: tokens.fontSizeBase200,
    lineHeight: tokens.lineHeightBase200,
    color: tokens.colorNeutralForeground1,
  },
  textarea: {
    minHeight: '200px',
    fontFamily: tokens.fontFamilyMonospace,
    width: '100%',
    '& textarea': {
      minHeight: '180px !important',
      height: 'auto !important',
      resize: 'vertical',
      lineHeight: '1.4',
    },
  },
  copyButton: {
    minWidth: 'auto',
  }
});

type GenerationMode = 'paragraphs' | 'characters';

const App: React.FC = () => {
  const styles = useStyles();
  const toasterId = useId('toaster');
  const { dispatchToast } = useToastController(toasterId);
  const inputRef = useRef<HTMLInputElement>(null);
  
  const [mode, setMode] = useState<GenerationMode>('paragraphs');
  const [amount, setAmount] = useState<number>(2);
  const [output, setOutput] = useState<string>('');

  // Validate amount when mode changes
  useEffect(() => {
    const maxValue = mode === 'paragraphs' ? 20 : 10000;
    if (amount > maxValue) {
      setAmount(maxValue);
    }
  }, [mode, amount]);

  const loremIntro = "Lorem ipsum dolor sit amet, consectetur adipiscing elit.";
  const loremSentences = [
    "Sed non risus. Suspendisse lectus tortor, dignissim sit amet, adipiscing nec, ultricies sed, dolor.",
    "Cras elementum ultrices diam. Maecenas ligula massa, varius a, semper congue, euismod non, mi.",
    "Proin porttitor, orci nec nonummy molestie, enim est eleifend mi, non fermentum diam nisl sit amet erat.",
    "Duis semper. Duis arcu massa, scelerisque vitae, consequat in, pretium a, enim.",
    "Pellentesque congue. Ut in risus volutpat libero pharetra tempor.",
    "Cras vestibulum bibendum augue. Praesent egestas leo in pede.",
    "Praesent blandit odio eu enim. Pellentesque sed dui ut augue blandit sodales.",
    "Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia Curae.",
    "Aliquam nibh. Mauris ac mauris sed pede pellentesque fermentum.",
    "Maecenas adipiscing ante non diam sodales hendrerit."
  ];

  const getRandomSentence = (): string => {
    return loremSentences[Math.floor(Math.random() * loremSentences.length)];
  };

  const generateParagraph = (includeIntro: boolean = false): string => {
    const sentenceCount = Math.floor(Math.random() * 5) + 3;
    let paragraph = includeIntro ? loremIntro + " " : "";

    for (let i = 0; i < sentenceCount - (includeIntro ? 1 : 0); i++) {
      paragraph += getRandomSentence() + " ";
    }
    return paragraph.trim();
  };

  const handleAmountChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
    const value = event.target.value;
    
    // Allow empty input for better UX while typing
    if (value === '') {
      setAmount(1);
      return;
    }
    
    // Only allow numbers
    if (!/^\d+$/.test(value)) {
      return; // Don't update if not a number
    }
    
    const numValue = parseInt(value, 10);
    const maxValue = mode === 'paragraphs' ? 20 : 10000;
    
    // Validate range
    if (numValue >= 1 && numValue <= maxValue) {
      setAmount(numValue);
    }
  };

  const handleKeyPress = (event: React.KeyboardEvent): void => {
    if (event.key === 'Enter') {
      event.preventDefault();
      generateText();
      // Keep focus on input for easy repeated generation
      setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
    }
  };

  const generateText = (): void => {
    let generatedOutput = "";
    console.log('Generating text with mode:', mode, 'amount:', amount); // Debug log

    if (mode === 'paragraphs') {
      for (let i = 0; i < amount; i++) {
        generatedOutput += generateParagraph(i === 0) + "\n\n";
      }
    } else {
      // Character mode
      if (amount === 1) {
        generatedOutput = loremIntro.charAt(0); // Just the first character 'L'
      } else {
        generatedOutput = loremIntro + " ";
        while (generatedOutput.length < amount - 1) { // Leave room for the period
          generatedOutput += getRandomSentence() + " ";
        }
        // Trim to exact length minus 1 to leave room for period
        generatedOutput = generatedOutput.slice(0, amount - 1);
        // Ensure it ends with a period
        generatedOutput += ".";
      }
    }

    console.log('Generated output length:', generatedOutput.length); // Debug log
    setOutput(generatedOutput);
    
    // Auto-copy to clipboard
    navigator.clipboard.writeText(generatedOutput).then(() => {
      dispatchToast(
        <Toast>
          <ToastTitle>Copied to clipboard!</ToastTitle>
        </Toast>,
        { intent: 'success', timeout: 3000 }
      );
    });
  };

  const copyToClipboard = (): void => {
    if (output) {
      navigator.clipboard.writeText(output).then(() => {
        dispatchToast(
          <Toast>
            <ToastTitle>Copied to clipboard!</ToastTitle>
          </Toast>,
          { intent: 'success', timeout: 3000 }
        );
      });
    }
  };

  return (
    <FluentProvider theme={webLightTheme}>
      <div className={styles.root}>
        <div className={styles.container}>
          <Card className={styles.card} onKeyDown={handleKeyPress}>
            <Title1 className={styles.title}>
              Placeholder Text Generator
            </Title1>

            <Field label="Generate by:" className={styles.field}>
              <Dropdown
                value={mode === 'paragraphs' ? 'Paragraphs' : 'Characters'}
                onOptionSelect={(_, data) => 
                  setMode(data.optionValue?.toLowerCase() as GenerationMode)
                }
              >
                <Option value="paragraphs">Paragraphs</Option>
                <Option value="characters">Characters</Option>
              </Dropdown>
            </Field>

            <Field label={`Amount: (Current: ${amount})`} className={styles.field}>
              <Input
                ref={inputRef}
                type="text"
                value={amount.toString()}
                onChange={handleAmountChange}
                onKeyDown={handleKeyPress}
                placeholder={mode === 'paragraphs' ? 'Enter 1-20' : 'Enter 1-10000'}
              />
            </Field>

            <Button
              appearance="primary"
              size="large"
              onClick={generateText}
              icon={<DocumentText24Regular />}
            >
              Generate Text
            </Button>

            <div className={styles.field}>
              <div className={styles.fieldHeader}>
                <span className={styles.fieldLabel}>Generated text:</span>
                {output && (
                  <Button
                    className={styles.copyButton}
                    appearance="subtle"
                    icon={<Copy24Regular />}
                    onClick={copyToClipboard}
                    title="Copy to clipboard"
                  />
                )}
              </div>
              <Textarea
                className={styles.textarea}
                value={output}
                readOnly
                placeholder="Click 'Generate Text' to create placeholder text..."
                resize="vertical"
                rows={10}
              />
            </div>
          </Card>
        </div>
        
        <Toaster toasterId={toasterId} />
      </div>
    </FluentProvider>
  );
};

export default App;
