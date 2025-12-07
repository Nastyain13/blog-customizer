import { ArrowButton } from 'src/ui/arrow-button';
import { Button } from 'src/ui/button';
import { useState, useRef, FormEvent, useEffect } from 'react';
import { Text } from 'src/ui/text';
import styles from './ArticleParamsForm.module.scss';
import { Select } from 'src/ui/select';
import { RadioGroup } from 'src/ui/radio-group';
import {
	ArticleStateType,
	backgroundColors,
	contentWidthArr,
	defaultArticleState,
	fontColors,
	fontFamilyOptions,
	fontSizeOptions,
	OptionType,
} from 'src/constants/articleProps';
import clsx from 'clsx';

interface ArticleParamsFormProps {
	onApply?: (styles: ArticleStateType) => void;
	showWarnings?: boolean;
}

export const ArticleParamsForm = ({ onApply }: ArticleParamsFormProps) => {
	const [isMenuOpen, setMenuOpened] = useState(false);
	const [articleState, setArticleState] =
		useState<ArticleStateType>(defaultArticleState);
	const [resetCounter, setResetCounter] = useState(0);
	const sidebarRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const saved = localStorage.getItem('articleStyles');
		if (saved) {
			try {
				const parsed = JSON.parse(saved);
				setArticleState(parsed);

				if (onApply) {
					onApply(parsed);
				}
			} catch {}
		}
	}, [onApply]);
	useEffect(() => {
		localStorage.setItem('articleStyles', JSON.stringify(articleState));
	}, [articleState]);

	const handleFontFamilyChange = (selected: OptionType) => {
		setArticleState((prev) => ({ ...prev, fontFamilyOption: selected }));
	};

	const handleFontSizeChange = (selected: OptionType) => {
		setArticleState((prev) => ({ ...prev, fontSizeOption: selected }));
	};

	const handleFontColorChange = (selected: OptionType) => {
		setArticleState((prev) => ({ ...prev, fontColor: selected }));
	};

	const handleBackgroundColorChange = (selected: OptionType) => {
		setArticleState((prev) => ({ ...prev, backgroundColor: selected }));
	};

	const handleContentWidthChange = (selected: OptionType) => {
		setArticleState((prev) => ({ ...prev, contentWidth: selected }));
	};

	const handleReset = () => {
		setArticleState(defaultArticleState);
		setResetCounter((c) => c + 1);
		setMenuOpened(false);

		if (onApply) {
			onApply(defaultArticleState);
		}
	};

	const handleFormSubmit = (e: FormEvent) => {
		e.preventDefault();

		if (onApply) {
			onApply(articleState);
		}

		setMenuOpened(false);
	};

	return (
		<>
			<ArrowButton
				isOpen={isMenuOpen}
				onClick={() => setMenuOpened(!isMenuOpen)}
			/>
			<aside
				ref={sidebarRef}
				className={clsx(styles.container, {
					[styles.container_open]: isMenuOpen,
				})}>
				<form className={styles.form} onSubmit={handleFormSubmit}>
					<Text as={'h2'} size={31} weight={800} uppercase={true}>
						Задайте параметры
					</Text>

					<fieldset className={styles.fieldSet}>
						<Select
							key={`font-family-${resetCounter}`}
							selected={articleState.fontFamilyOption}
							options={fontFamilyOptions}
							title={'Шрифт'}
							onChange={handleFontFamilyChange}
							onClose={() => {}}
						/>
						<RadioGroup
							key={`font-size-${resetCounter}`}
							name={'fontSize'}
							options={fontSizeOptions}
							selected={articleState.fontSizeOption}
							title={'Размер шрифта'}
							onChange={handleFontSizeChange}
						/>
						<Select
							key={`font-color-${resetCounter}`}
							selected={articleState.fontColor}
							options={fontColors}
							title={'Цвет шрифта'}
							onChange={handleFontColorChange}
							onClose={() => {}}
						/>
					</fieldset>

					<fieldset className={clsx(styles.fieldSet, styles.contentFieldSet)}>
						<Select
							key={`background-${resetCounter}`}
							selected={articleState.backgroundColor}
							options={backgroundColors}
							title={'Цвет фона'}
							onChange={handleBackgroundColorChange}
							onClose={() => {}}
						/>
						<Select
							key={`content-width-${resetCounter}`}
							selected={articleState.contentWidth}
							options={contentWidthArr}
							title={'Ширина контента'}
							onChange={handleContentWidthChange}
							onClose={() => {}}
						/>
					</fieldset>

					<div className={styles.bottomContainer}>
						<Button
							title='Сбросить'
							htmlType='button'
							type='clear'
							onClick={handleReset}
						/>
						<Button title='Применить' htmlType='submit' type='apply' />
					</div>
				</form>
			</aside>
		</>
	);
};
